import {assertWrap, check} from '@augment-vir/assert';
import {
    getObjectTypedValues,
    mapObjectValues,
    omitObjectKeys,
    type SelectFrom,
} from '@augment-vir/common';
import {type Color, type PDFDocument, type PDFFont, type PDFPage} from '@cantoo/pdf-lib';
import {type PdfPageHeaderCallback, type PdfPageHeaderFonts} from '../pdf-page-header.js';
import {type RenderPdfOptions} from '../render-types.js';
import {
    createPdfEmojiFonts,
    hasEmojiStyle,
    isEmoji,
    splitIntoCharacters,
    type PdfEmojiFonts,
} from './pdf-emoji.js';

/** Millimeters to PDF points conversion factor. */
const mmToPoints = 2.835;

/** A4 page dimensions in points. */
const a4 = {
    width: 210 * mmToPoints,
    height: 297 * mmToPoints,
} as const;

/** Default page margins in points. */
const defaultMargins = {
    top: 10 * mmToPoints,
    bottom: 10 * mmToPoints,
    left: 12 * mmToPoints,
    right: 12 * mmToPoints,
} as const;

/** Standard font sizes in points. */
export const pdfFontSizes = {
    body: 8,
    h1: 15,
    h2: 12,
    h3: 10,
    small: 6,
    code: 7,
    source: 6,
} as const;

type PdfColors = {
    black: Color;
    gray: Color;
    lightGray: Color;
    faintGray: Color;
    codeBackground: Color;
    blue: Color;
    white: Color;
    headerBackground: Color;
    tableBorder: Color;
};

let cachedPdfColors: PdfColors | undefined;

/** Standard colors used in PDF rendering. Lazily initialized via dynamic import. */
export async function getPdfColors(): Promise<PdfColors> {
    if (!cachedPdfColors) {
        const {rgb} = await import('@cantoo/pdf-lib');
        cachedPdfColors = {
            black: rgb(0, 0, 0),
            gray: rgb(0.4, 0.4, 0.4),
            lightGray: rgb(0.85, 0.85, 0.85),
            faintGray: rgb(0.5, 0.5, 0.5),
            codeBackground: rgb(0.95, 0.95, 0.95),
            blue: rgb(0, 0, 0.8),
            white: rgb(1, 1, 1),
            headerBackground: rgb(0.97, 0.97, 0.98),
            tableBorder: rgb(0.8, 0.8, 0.8),
        };
    }
    return cachedPdfColors;
}

/** Line height multiplier applied to font size. */
const lineHeightMultiplier = 1.3;

/** Gap between sections in points. */
export const sectionGap = 6;

/** Gap between cards in points. */
export const cardGap = 10;

/** All embedded fonts available for PDF rendering. */
export type PdfFonts = PdfPageHeaderFonts;

/**
 * Core layout engine for building PDF documents. Manages cursor position, page creation, font
 * embedding, text measurement and wrapping, and basic drawing primitives.
 */
export class PdfDocumentBuilder {
    public readonly pdfDoc: PDFDocument;
    public readonly fonts: PdfFonts;
    public readonly contentWidth: number;
    public readonly contentX: number;

    protected readonly pageHeaderHeight: number;
    protected readonly getPageHeaderRenderer: PdfPageHeaderCallback | undefined;

    protected currentPage: PDFPage;
    protected currentPageHeaderHeight: number;
    protected cursorY: number;

    protected constructor(
        pdfDoc: PDFDocument,
        fonts: PdfFonts,
        {
            pageHeaderHeight,
            getPageHeaderRenderer,
        }: Readonly<{
            pageHeaderHeight: number;
            getPageHeaderRenderer?: PdfPageHeaderCallback | undefined;
        }>,
    ) {
        this.pdfDoc = pdfDoc;
        this.fonts = fonts;
        this.contentWidth = a4.width - defaultMargins.left - defaultMargins.right;
        this.contentX = defaultMargins.left;
        this.pageHeaderHeight = pageHeaderHeight;
        this.getPageHeaderRenderer = getPageHeaderRenderer;
        this.currentPageHeaderHeight = 0;
        this.currentPage = this.addPage();
        this.cursorY = this.getContentStartY();
    }

    public static async create({
        pageHeader,
        loadEmojiPng,
    }: Readonly<
        SelectFrom<RenderPdfOptions, {pageHeader: true; loadEmojiPng: true}>
    > = {}): Promise<PdfDocumentBuilder> {
        const {PDFDocument, StandardFonts} = await import('@cantoo/pdf-lib');

        const pdfDoc = await PDFDocument.create();
        fallbackFonts.set(pdfDoc, {
            symbol: pdfDoc.embedStandardFont(StandardFonts.Symbol),
            emoji: loadEmojiPng && createPdfEmojiFonts(pdfDoc, loadEmojiPng),
        });

        const [
            regular,
            bold,
            italic,
            boldItalic,
            mono,
            monoBold,
        ] = await Promise.all([
            pdfDoc.embedFont(StandardFonts.Helvetica),
            pdfDoc.embedFont(StandardFonts.HelveticaBold),
            pdfDoc.embedFont(StandardFonts.HelveticaOblique),
            pdfDoc.embedFont(StandardFonts.HelveticaBoldOblique),
            pdfDoc.embedFont(StandardFonts.Courier),
            pdfDoc.embedFont(StandardFonts.CourierBold),
        ]);

        const fonts = {
            regular,
            bold,
            italic,
            boldItalic,
            mono,
            monoBold,
        };

        const builder = new PdfDocumentBuilder(pdfDoc, fonts, {
            pageHeaderHeight: pageHeader?.height ?? 0,
            getPageHeaderRenderer: pageHeader
                ? await pageHeader.create({
                      pdfDocument: pdfDoc,
                      fonts: mapObjectValues(fonts, (fontName, font) => {
                          return measureWithFallbackFonts(font);
                      }),
                  })
                : undefined,
        });
        await builder.startPage();
        return builder;
    }

    /**
     * Loads the images for every emoji in the given content's strings, no matter how deeply they're
     * nested. Text is measured and drawn without waiting, so an emoji that wasn't loaded first is
     * drawn as `?`.
     */
    public async loadEmojis(content: unknown): Promise<void> {
        const emojiFonts = fallbackFonts.get(this.pdfDoc)?.emoji;

        if (emojiFonts) {
            collectStrings(content).forEach((text) => splitIntoFontRuns(text, this.fonts.regular));
            await emojiFonts.loadQueued();
        }
    }

    public getCursorY(): number {
        return this.cursorY;
    }

    public getPage(): PDFPage {
        return this.currentPage;
    }

    /** Calculate the line height for a given font size. */
    public lineHeight(fontSize: number): number {
        return fontSize * lineHeightMultiplier;
    }

    /** Ensure there is enough vertical space on the current page. Creates a new page if not. */
    public async ensureSpace(neededHeight: number): Promise<void> {
        if (this.cursorY - neededHeight < defaultMargins.bottom) {
            await this.newPage();
        }
    }

    /** Create a new page and reset the cursor. */
    public async newPage(): Promise<void> {
        this.currentPage = this.addPage();
        await this.startPage();
    }

    /** Move the cursor down by the given amount. */
    public advanceCursor(amount: number): void {
        this.cursorY -= amount;
    }

    /**
     * Draw a single line of text at the current cursor position. Does not wrap or advance the
     * cursor.
     */
    public async drawTextLine(
        text: string,
        {
            font,
            size,
            color,
            x,
            y,
        }: Readonly<{
            font: PDFFont;
            size: number;
            color?: Color | undefined;
            x?: number | undefined;
            y?: number | undefined;
        }>,
    ): Promise<void> {
        const colors = await getPdfColors();
        let runX = x ?? this.contentX;
        for (const run of splitIntoFontRuns(text, font)) {
            /**
             * Each `drawText` call adds an entry to the page's font dictionary after scanning every
             * existing entry, so drawing invisible runs past the page edge would make long
             * unwrapped lines of mixed fonts quadratic.
             */
            if (runX >= this.currentPage.getWidth()) {
                break;
            }
            this.currentPage.drawText(run.text, {
                x: runX,
                y: y ?? this.cursorY - size,
                size,
                font: run.font,
                color: color || colors.black,
            });
            runX += run.font.widthOfTextAtSize(run.text, size);
        }
    }

    /**
     * Draw wrapped text at the current cursor position and advance the cursor. Returns the total
     * height consumed.
     */
    public async drawWrappedText(
        text: string,
        {
            font,
            size,
            color,
            x,
            maxWidth,
        }: Readonly<{
            font: PDFFont;
            size: number;
            color?: Color | undefined;
            x?: number | undefined;
            maxWidth?: number | undefined;
        }>,
    ): Promise<number> {
        const effectiveMaxWidth = maxWidth ?? this.contentWidth;
        const effectiveX = x ?? this.contentX;
        const lines = wrapText({
            text,
            font,
            fontSize: size,
            maxWidth: effectiveMaxWidth,
        });
        const lineH = this.lineHeight(size);
        const fullHeight = lines.length * lineH;
        const maxContentHeight = this.getContentStartY() - defaultMargins.bottom;

        /**
         * If the full text block fits on a single page but not the remaining space on the current
         * page, start a new page to avoid splitting it across the page break.
         */
        if (fullHeight <= maxContentHeight) {
            await this.ensureSpace(fullHeight);
        }

        let totalHeight = 0;

        for (const line of lines) {
            await this.ensureSpace(lineH);
            await this.drawTextLine(line, {
                font,
                size,
                color,
                x: effectiveX,
            });
            this.advanceCursor(lineH);
            totalHeight += lineH;
        }

        return totalHeight;
    }

    /** Measure the height that wrapped text would consume without drawing it. */
    public measureWrappedTextHeight(
        text: string,
        {
            font,
            size,
            maxWidth,
        }: Readonly<{
            font: PDFFont;
            size: number;
            maxWidth?: number | undefined;
        }>,
    ): number {
        const lines = wrapText({
            text,
            font,
            fontSize: size,
            maxWidth: maxWidth ?? this.contentWidth,
        });
        return lines.length * this.lineHeight(size);
    }

    /** Draw a horizontal line. */
    public async drawLine({
        x1,
        y1,
        x2,
        y2,
        thickness,
        color,
    }: Readonly<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        thickness?: number | undefined;
        color?: Color | undefined;
    }>): Promise<void> {
        const colors = await getPdfColors();
        this.currentPage.drawLine({
            start: {
                x: x1,
                y: y1,
            },
            end: {
                x: x2,
                y: y2,
            },
            thickness: thickness ?? 0.5,
            color: color || colors.tableBorder,
        });
    }

    /** Draw a filled and/or bordered rectangle. */
    public drawRect({
        x,
        y,
        width,
        height,
        fillColor,
        borderColor,
        borderWidth,
    }: Readonly<{
        x: number;
        y: number;
        width: number;
        height: number;
        fillColor?: Color | undefined;
        borderColor?: Color | undefined;
        borderWidth?: number | undefined;
    }>): void {
        this.currentPage.drawRectangle({
            x,
            y,
            width,
            height,
            ...(fillColor
                ? {
                      color: fillColor,
                  }
                : {}),
            ...(borderColor
                ? {
                      borderColor,
                      borderWidth: borderWidth ?? 0.5,
                  }
                : {}),
        });
    }

    public async save(): Promise<Uint8Array> {
        return await this.pdfDoc.save();
    }

    protected addPage(): PDFPage {
        return this.pdfDoc.addPage([
            a4.width,
            a4.height,
        ]);
    }

    /** Draw the current page's header, if it has one, and move the cursor below it. */
    protected async startPage(): Promise<void> {
        const pageNumber = this.pdfDoc.getPageCount();
        const renderPageHeader = this.getPageHeaderRenderer?.({
            pageNumber,
        });

        this.currentPageHeaderHeight = renderPageHeader ? this.pageHeaderHeight : 0;
        this.cursorY = this.getContentStartY();

        if (!renderPageHeader) {
            return;
        }

        const context = {
            pageNumber,
            headerBounds: {
                x: this.contentX,
                y: this.getContentStartY(),
                width: this.contentWidth,
                height: this.currentPageHeaderHeight,
            },
        };
        const emojiFonts = fallbackFonts.get(this.pdfDoc)?.emoji;

        if (emojiFonts) {
            const {PDFDocument} = await import('@cantoo/pdf-lib');
            const throwawayDoc = await PDFDocument.create();
            fallbackFonts.set(throwawayDoc, assertWrap.isDefined(fallbackFonts.get(this.pdfDoc)));
            renderPageHeader({
                ...context,
                page: await addFallbackFontsToPage(
                    throwawayDoc.addPage([
                        a4.width,
                        a4.height,
                    ]),
                    this.fonts.regular,
                ),
            });
            await emojiFonts.loadQueued();
        }

        const originalDrawText = this.currentPage.drawText.bind(this.currentPage);
        renderPageHeader({
            ...context,
            page: await addFallbackFontsToPage(this.currentPage, this.fonts.regular),
        });
        this.currentPage.drawText = originalDrawText;
    }

    protected getContentStartY(): number {
        return a4.height - defaultMargins.top - this.currentPageHeaderHeight;
    }
}

/**
 * Column widths that fill `availableWidth`, sized like a browser's auto table layout: a column is
 * never narrower than its widest word (unless those words alone overflow `availableWidth`), and the
 * rest of the space goes to columns in proportion to how much their text would need to wrap.
 */
export function computeTableColumnWidths({
    columns,
    availableWidth,
    cellPadding,
    fontSize,
}: Readonly<{
    /** Each column's cells, header included. */
    columns: ReadonlyArray<ReadonlyArray<Readonly<{text: string; font: PDFFont}>>>;
    availableWidth: number;
    cellPadding: number;
    fontSize: number;
}>) {
    const measuredColumns = columns.map((cells) => {
        return cells.reduce(
            (widths, cell) => {
                return {
                    minWidth: cell.text.split(/\s+/).reduce((widest, word) => {
                        return Math.max(
                            widest,
                            measureTextWidth(word, cell.font, fontSize) + cellPadding * 2,
                        );
                    }, widths.minWidth),
                    preferredWidth: Math.max(
                        widths.preferredWidth,
                        measureTextWidth(cell.text, cell.font, fontSize) + cellPadding * 2,
                    ),
                };
            },
            {
                minWidth: cellPadding * 2,
                preferredWidth: cellPadding * 2,
            },
        );
    });

    const totalPreferred = measuredColumns.reduce(
        (sum, {preferredWidth}) => sum + preferredWidth,
        0,
    );

    if (totalPreferred <= availableWidth) {
        return measuredColumns.map(
            ({preferredWidth}) => (preferredWidth / totalPreferred) * availableWidth,
        );
    }

    const totalMin = measuredColumns.reduce((sum, {minWidth}) => sum + minWidth, 0);

    if (totalMin >= availableWidth) {
        return measuredColumns.map(({minWidth}) => (minWidth / totalMin) * availableWidth);
    }

    return measuredColumns.map(({minWidth, preferredWidth}) => {
        return (
            minWidth +
            ((preferredWidth - minWidth) / (totalPreferred - totalMin)) *
                (availableWidth - totalMin)
        );
    });
}

/**
 * Split a word into pieces that each fit within maxWidth, breaking between characters but never
 * inside an emoji.
 */
export function splitWordToFit({
    word,
    font,
    fontSize,
    maxWidth,
}: Readonly<{word: string; font: PDFFont; fontSize: number; maxWidth: number}>) {
    if (measureTextWidth(word, font, fontSize) <= maxWidth) {
        return [word];
    }

    /** Built in place because copying the pieces per character is quadratic for long words. */
    const pieces: string[] = [];

    splitIntoCharacters(word).forEach((char) => {
        const lastIndex = pieces.length - 1;
        const lastPiece = pieces[lastIndex];

        if (
            lastPiece != undefined &&
            /** Measuring a piece per zero-width character is quadratic for long runs of them. */
            (!measureTextWidth(char, font, fontSize) ||
                measureTextWidth(lastPiece + char, font, fontSize) <= maxWidth)
        ) {
            pieces[lastIndex] = lastPiece + char;
        } else {
            pieces.push(char);
        }
    });

    return pieces;
}

/** Wrap text into lines that fit within maxWidth. A word wider than maxWidth is broken across lines. */
export function wrapText({
    text,
    font,
    fontSize,
    maxWidth,
}: Readonly<{text: string; font: PDFFont; fontSize: number; maxWidth: number}>): string[] {
    if (!text) {
        return [''];
    }

    const paragraphs = text.split('\n');
    const allLines: string[] = [];

    paragraphs.forEach((paragraph) => {
        if (!paragraph.trim()) {
            allLines.push('');
            return;
        }

        const words = paragraph
            .split(/\s+/)
            .filter(check.isTruthy)
            .flatMap((word) => {
                return splitWordToFit({
                    word,
                    font,
                    fontSize,
                    maxWidth,
                });
            });
        let currentLine = '';

        words.forEach((word) => {
            const testLine = currentLine ? `${currentLine} ${word}` : word;
            const testWidth = measureTextWidth(testLine, font, fontSize);

            if (testWidth > maxWidth && currentLine) {
                allLines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        });

        if (currentLine) {
            allLines.push(currentLine);
        }
    });

    return allLines.length ? allLines : [''];
}

export type TableStyleConfig = {font: PDFFont; size: number; color: Color};

/** Draws one table row, wrapping each cell to its column and sizing the row to the tallest cell. */
export async function drawTableRow({
    cells,
    columnWidths,
    builder,
    cellPadding,
    isHeader,
    boldFirstCell,
    styleConfig,
}: Readonly<{
    cells: ReadonlyArray<string>;
    columnWidths: ReadonlyArray<number>;
    builder: PdfDocumentBuilder;
    cellPadding: number;
    isHeader: boolean;
    boldFirstCell?: boolean | undefined;
    styleConfig: Readonly<TableStyleConfig>;
}>) {
    const fontSize = styleConfig.size;
    const lineH = builder.lineHeight(fontSize);

    /** Wrap each cell's text and determine the row height from the tallest cell. */
    const cellWrappedLines = cells.map((cellText, cellIndex) => {
        const columnWidth = columnWidths[cellIndex] ?? 60;
        const useBold = isHeader || (boldFirstCell && cellIndex === 0);
        const font = useBold ? builder.fonts.bold : styleConfig.font;
        const maxTextWidth = columnWidth - cellPadding * 2;
        return wrapText({
            text: cellText,
            font,
            fontSize,
            maxWidth: maxTextWidth,
        });
    });

    const maxLineCount = Math.max(1, ...cellWrappedLines.map((lines) => lines.length));
    const rowHeight = maxLineCount * lineH + cellPadding * 2;

    await builder.ensureSpace(rowHeight);

    const rowTop = builder.getCursorY();
    const rowBottom = rowTop - rowHeight;
    let cellX = builder.contentX;

    if (isHeader) {
        builder.drawRect({
            x: builder.contentX,
            y: rowBottom,
            width: builder.contentWidth,
            height: rowHeight,
            fillColor: (await getPdfColors()).headerBackground,
        });
    }

    for (const [
        cellIndex,
        lines,
    ] of cellWrappedLines.entries()) {
        const columnWidth = columnWidths[cellIndex] ?? 60;
        const useBold = isHeader || (boldFirstCell && cellIndex === 0);
        const font = useBold ? builder.fonts.bold : styleConfig.font;

        for (const [
            lineIndex,
            line,
        ] of lines.entries()) {
            await builder.drawTextLine(line, {
                font,
                size: fontSize,
                color: styleConfig.color,
                x: cellX + cellPadding,
                y: rowTop - cellPadding - fontSize - lineIndex * lineH,
            });
        }

        cellX += columnWidth;
    }

    /** Draw row border. */
    await builder.drawLine({
        x1: builder.contentX,
        y1: rowBottom,
        x2: builder.contentX + builder.contentWidth,
        y2: rowBottom,
        color: (await getPdfColors()).tableBorder,
    });

    builder.advanceCursor(rowHeight);
}

/** Measure the width of text with a given font and size. */
export function measureTextWidth(text: string, font: PDFFont, fontSize: number): number {
    return splitIntoFontRuns(text, font).reduce(
        (width, run) => width + run.font.widthOfTextAtSize(run.text, fontSize),
        0,
    );
}

/**
 * Keyed by document, rather than stored on {@link PdfDocumentBuilder}, so functions that only
 * receive a `PDFFont` (like {@link measureTextWidth}) can find them through `font.doc`.
 */
const fallbackFonts = new WeakMap<
    PDFDocument,
    {
        symbol: PDFFont;
        emoji: PdfEmojiFonts | undefined;
    }
>();

/**
 * Pdf-lib standard fonts only encode WinAnsi (Latin-1) characters, so characters `font` can't
 * encode are drawn in the standard Symbol font (which covers arrows, Greek, and math symbols) or
 * the emoji font instead. Characters none of them can draw become `?`.
 */
function splitIntoFontRuns(text: string, font: PDFFont) {
    const charRuns = splitIntoCharacters(text).flatMap((char) => mapCharacterToFonts(char, font));
    const runStarts = charRuns.flatMap((charRun, index) => {
        return charRuns[index - 1]?.font === charRun.font
            ? []
            : [
                  {
                      index,
                      font: charRun.font,
                  },
              ];
    });

    return runStarts.map((runStart, startIndex) => {
        return {
            text: charRuns
                .slice(runStart.index, runStarts[startIndex + 1]?.index ?? charRuns.length)
                .map((charRun) => charRun.text)
                .join(''),
            font: runStart.font,
        };
    });
}

/** Return type is explicit because this is recursive. */
function collectStrings(value: unknown): string[] {
    if (check.isString(value)) {
        return [value];
    } else if (check.isPrimitive(value)) {
        return [];
    } else {
        return getObjectTypedValues(value).flatMap(collectStrings);
    }
}

function mapCharacterToFonts(character: string, font: PDFFont) {
    /** Not required for correctness: this only skips the slower emoji checks for ordinary text. */
    if (character.length === 1 && canEncode(font, character)) {
        return [
            {
                text: character,
                font,
            },
        ];
    }

    const fallbacks = fallbackFonts.get(font.doc);
    /** No font has glyphs for variation selectors: they only pick between plain text and emoji. */
    const textRuns = Array.from(character.replace(/[\uFE0E\uFE0F]/g, '')).map((char) => {
        return {
            text: char,
            font: canEncode(font, char)
                ? font
                : fallbacks && canEncode(fallbacks.symbol, char)
                  ? fallbacks.symbol
                  : undefined,
        };
    });
    const encodableRuns = textRuns.filter((run): run is {text: string; font: PDFFont} => {
        return !!run.font;
    });
    const isPlainText = encodableRuns.length === textRuns.length;

    if (isPlainText && !hasEmojiStyle(character)) {
        return encodableRuns;
    }

    const emojiFont = isEmoji(character) ? fallbacks?.emoji?.getFont(character) : undefined;

    if (emojiFont) {
        return [
            {
                text: character,
                font: emojiFont,
            },
        ];
    }

    return isPlainText
        ? encodableRuns
        : [
              {
                  text: '?',
                  font,
              },
          ];
}

/** Creates a copy of a font whose measurements include characters drawn in fallback fonts. */
function measureWithFallbackFonts(font: PDFFont): PDFFont {
    return Object.assign(Object.create(font), {
        widthOfTextAtSize(text: string, size: number) {
            return measureTextWidth(text, font, size);
        },
    } satisfies Partial<PDFFont>);
}

/**
 * Makes `page.drawText` use fallback fonts. Page headers draw straight on the pdf-lib page, which
 * can only draw each text in a single font.
 */
async function addFallbackFontsToPage(page: PDFPage, defaultFont: PDFFont) {
    const {breakTextIntoLines, cleanText, lineSplit, toRadians} = await import('@cantoo/pdf-lib');
    const drawText = page.drawText.bind(page);

    page.drawText = (text, options = {}) => {
        /** Not `page.getFont()`, which would embed one more copy of Helvetica in the document. */
        const font = options.font || page['font'] || defaultFont;
        const size = options.size || page['fontSize'];
        const spacing = options.characterSpacing ?? 0;

        function measureRuns(runs: ReadonlyArray<Readonly<{text: string; font: PDFFont}>>) {
            return runs.reduce((width, run) => {
                return (
                    width +
                    run.font.widthOfTextAtSize(run.text, size) +
                    spacing * run.font.glyphCountOfText(run.text)
                );
            }, 0);
        }

        const lines =
            options.maxWidth == undefined
                ? lineSplit(cleanText(text))
                : breakTextIntoLines(
                      text,
                      options.wordBreaks || page.doc.defaultWordBreaks,
                      options.maxWidth,
                      (word) => measureRuns(splitIntoFontRuns(word, font)),
                  );
        /** The same text matrix that pdf-lib's `drawText` creates from these options. */
        const rotation = options.rotate ? toRadians(options.rotate) : 0;
        const xSkew = options.xSkew ? toRadians(options.xSkew) : 0;
        const ySkew = options.ySkew ? toRadians(options.ySkew) : 0;

        lines.forEach((line, lineIndex) => {
            const offsetY = -lineIndex * (options.lineHeight ?? page['lineHeight']);

            let offsetX = 0;

            splitIntoFontRuns(line, font).forEach((run) => {
                drawText(run.text, {
                    ...omitObjectKeys(options, ['maxWidth']),
                    font: run.font,
                    x:
                        (options.x ?? page.getX()) +
                        offsetX * Math.cos(rotation) +
                        offsetY * (Math.tan(ySkew) - Math.sin(rotation)),
                    y:
                        (options.y ?? page.getY()) +
                        offsetX * (Math.sin(rotation) + Math.tan(xSkew)) +
                        offsetY * Math.cos(rotation),
                });
                offsetX += measureRuns([run]);
            });
        });
    };

    return page;
}

/**
 * Cached because it's checked per character. `encodeText` can't be used to check instead: it
 * silently encodes unsupported characters as `?`.
 */
const fontCharacterSets = new WeakMap<PDFFont, Set<number>>();

function canEncode(font: PDFFont, char: string) {
    const existing = fontCharacterSets.get(font);
    const characterSet = existing || new Set(font.getCharacterSet());
    if (!existing) {
        fontCharacterSets.set(font, characterSet);
    }
    return characterSet.has(char.codePointAt(0) ?? Number.NaN);
}
