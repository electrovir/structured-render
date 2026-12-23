import {assert} from '@augment-vir/assert';
import {
    createArray,
    measureExecutionDuration,
    removeDuplicates,
    round,
    wait,
} from '@augment-vir/common';
import {describe, extractTestNameAsDir, it} from '@augment-vir/test';
import {
    ColorTypes,
    degrees,
    PDFDict,
    PDFDocument,
    PDFName,
    PDFRawStream,
    rgb,
    StandardFonts,
} from '@cantoo/pdf-lib';
import {compareImages} from '@virmator/test/dist/web-screenshot-plugin/compare-images.js';
import {existsSync} from 'node:fs';
import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {join, resolve} from 'node:path';
import {pdf} from 'pdf-to-img';
import {ViraColorVariant} from 'vira';
import {renderToPdf, StructuredRenderSectionType, type StructuredRenderData} from '../index.js';
import {StructuredRenderCellDirection} from '../structured-render-data/sections/table.section.js';
import {exampleCard, exampleIcons} from '../structured-render-data/structured-render-data.mock.js';
import {type PdfPageHeader} from './pdf-page-header.js';
import {
    computeTableColumnWidths,
    drawTableRow,
    measureTextWidth,
    PdfDocumentBuilder,
    splitWordToFit,
    wrapText,
} from './pdf/pdf-document-builder.js';
import {getPdfTagColors, renderSectionToPdf} from './pdf/pdf-section-renderers.js';
import {defaultRenderOptions, type RenderPdfOptions} from './render-types.js';

// cspell:word keycap

/**
 * Loads the copy of Pdf.js that `pdf-to-img` uses. Pdf.js keeps its worker on `globalThis`, so a
 * second version in the same process gets the first version's worker and throws.
 */
const {getDocument} = (await import(
    createRequire(import.meta.resolve('pdf-to-img')).resolve('pdfjs-dist/legacy/build/pdf.mjs')
)) as typeof import('pdfjs-dist/legacy/build/pdf.mjs');

const monoRepoDirPath = resolve(import.meta.dirname, '..', '..', '..', '..');
const notCommittedDirPath = join(monoRepoDirPath, '.not-committed');
const testOutputDirPath = join(notCommittedDirPath, 'tests');
const testComparisonDirPath = join(monoRepoDirPath, 'test-files');

function getPageFontRefs(builder: PdfDocumentBuilder) {
    return (
        builder
            .getPage()
            .node.Resources()
            ?.lookup(PDFName.of('Font'), PDFDict)
            .values()
            .map(String) || []
    );
}

async function renderPdfToFirstPagePng(pdfBytes: Uint8Array): Promise<Buffer> {
    const document = await pdf(Buffer.from(pdfBytes), {
        scale: 2,
    });

    for await (const page of document) {
        return Buffer.from(page);
    }

    throw new Error('PDF has no pages.');
}

const exampleEmojiPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/iZk9HQAAAABJRU5ErkJggg==',
    'base64',
);

/** Tall enough to need a new page after a few lines of text. */
const tallPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAEsCAAAAAAnO4YJAAAAD0lEQVR42mNgGAWjgPoAAAJYAAEZvjBEAAAAAElFTkSuQmCC',
    'base64',
);

const familyEmoji = '\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}';
const flagEmoji = '\u{1F1FA}\u{1F1F8}';
const skinToneEmoji = '\u{1F44D}\u{1F3FD}';
const keycapEmoji = '1\uFE0F\u20E3';

async function createEmojiBuilder(content: string) {
    const builder = await PdfDocumentBuilder.create({
        loadEmojiPng() {
            return exampleEmojiPng;
        },
    });
    await builder.loadEmojis(content);
    return builder;
}

/** Reads text the same way a PDF viewer does when copying it. */
async function readPdfText(pdfBytes: Uint8Array) {
    const document = await getDocument({
        /** Pdf.js detaches the buffer that it's given. */
        data: new Uint8Array(pdfBytes),
        verbosity: 0,
    }).promise;
    const pages = await createArray(document.numPages, async (pageIndex) => {
        return (await (await document.getPage(pageIndex + 1)).getTextContent()).items.filter(
            (item) => 'str' in item,
        );
    });
    await document.loadingTask.destroy();

    return pages.flat();
}

async function readPdfLines(pdfBytes: Uint8Array) {
    return (await readPdfText(pdfBytes))
        .map(({str, hasEOL}) => (hasEOL ? `${str}\n` : str))
        .join('')
        .split('\n');
}

async function countPdfImages(pdfBytes: Uint8Array) {
    return (await PDFDocument.load(pdfBytes)).context.enumerateIndirectObjects().filter(
        ([
            ,
            value,
        ]) => {
            return (
                value instanceof PDFRawStream &&
                value.dict.get(PDFName.of('Subtype')) === PDFName.of('Image')
            );
        },
    ).length;
}

describe(renderToPdf.name, () => {
    it('renders configured tag colors', async (testContext) => {
        const pdfBytes = await renderToPdf(
            [
                {
                    cardTitle: 'Tag colors',
                    sections: [
                        {
                            type: StructuredRenderSectionType.tag,
                            text: 'Warning tag',
                            color: {
                                variant: ViraColorVariant.Warning,
                            },
                        },
                        {
                            type: StructuredRenderSectionType.tag,
                            text: 'Custom tag',
                            color: {
                                custom: {
                                    backgroundColor: '#123456',
                                    foregroundColor: '#fedcba',
                                },
                            },
                        },
                    ],
                },
            ],
            'tag-colors.pdf',
            {
                icons: {},
            },
        );
        const pdfFileName = extractTestNameAsDir(testContext) + '.pdf';
        const pngFileName = extractTestNameAsDir(testContext) + '.png';

        await mkdir(testOutputDirPath, {
            recursive: true,
        });
        await writeFile(join(testOutputDirPath, pdfFileName), pdfBytes);
        await writeFile(
            join(testOutputDirPath, pngFileName),
            await renderPdfToFirstPagePng(pdfBytes),
        );

        assert.deepEquals(
            await getPdfTagColors({
                variant: ViraColorVariant.Warning,
            }),
            {
                backgroundColor: {
                    type: ColorTypes.RGB,
                    red: 1,
                    green: 241 / 255,
                    blue: 194 / 255,
                },
                foregroundColor: {
                    type: ColorTypes.RGB,
                    red: 104 / 255,
                    green: 45 / 255,
                    blue: 3 / 255,
                },
            },
        );
        assert.deepEquals(
            await getPdfTagColors({
                custom: {
                    backgroundColor: '#123456',
                    foregroundColor: '#fedcba',
                },
            }),
            {
                backgroundColor: {
                    type: ColorTypes.RGB,
                    red: 18 / 255,
                    green: 52 / 255,
                    blue: 86 / 255,
                },
                foregroundColor: {
                    type: ColorTypes.RGB,
                    red: 254 / 255,
                    green: 220 / 255,
                    blue: 186 / 255,
                },
            },
        );
    });

    it('renders consumer-defined headers only on pages selected by the callback', async (testContext) => {
        const headerPageNumbers = new Set<number>();
        const pdfBytes = await renderToPdf(
            [
                {
                    sections: [
                        {
                            type: StructuredRenderSectionType.text,
                            text: createArray(160, () => {
                                return 'Example report detail.';
                            }).join('\n'),
                        },
                    ],
                },
            ],
            'custom-page-header.pdf',
            {
                icons: {},
                pageHeader: {
                    height: 36,
                    create({pdfDocument, fonts}) {
                        pdfDocument.setAuthor('Test report generator');

                        return ({pageNumber}) => {
                            if (pageNumber !== 1) {
                                return undefined;
                            }

                            return ({page, headerBounds}) => {
                                headerPageNumbers.add(pageNumber);
                                page.drawText(`Example header ${pageNumber}`, {
                                    x: headerBounds.x + 6,
                                    y: headerBounds.y + headerBounds.height - 14,
                                    font: fonts.bold,
                                    size: 10,
                                });
                                page.drawLine({
                                    start: {
                                        x: headerBounds.x,
                                        y: headerBounds.y + 2,
                                    },
                                    end: {
                                        x: headerBounds.x + headerBounds.width,
                                        y: headerBounds.y + 2,
                                    },
                                    thickness: 1,
                                });
                            };
                        };
                    },
                },
            },
        );
        const pdfFileName = extractTestNameAsDir(testContext) + '.pdf';
        const pngFileName = extractTestNameAsDir(testContext) + '.png';

        await mkdir(testOutputDirPath, {
            recursive: true,
        });
        await writeFile(join(testOutputDirPath, pdfFileName), pdfBytes);
        await writeFile(
            join(testOutputDirPath, pngFileName),
            await renderPdfToFirstPagePng(pdfBytes),
        );

        const pdfDocument = await PDFDocument.load(pdfBytes);
        assert.isLengthAtLeast(pdfDocument.getPages(), 2);
        assert.strictEquals(pdfDocument.getAuthor(), 'Test report generator');
        assert.deepEquals([...headerPageNumbers], [1]);
    });

    it('does not reserve header space when the callback returns undefined', async () => {
        const builder = await PdfDocumentBuilder.create({
            pageHeader: {
                height: 36,
                create() {
                    return ({pageNumber}) => {
                        return pageNumber === 1 ? () => {} : undefined;
                    };
                },
            },
        });
        const headerPageCursorY = builder.getCursorY();

        await builder.newPage();

        assert.isApproximately(builder.getCursorY() - headerPageCursorY, 36, 0.001);
    });

    it('measures characters outside WinAnsi with the Symbol font', async () => {
        const builder = await PdfDocumentBuilder.create();
        const symbolFont = await builder.pdfDoc.embedFont(StandardFonts.Symbol);

        assert.isApproximately(
            measureTextWidth('a→b', builder.fonts.regular, 8),
            builder.fonts.regular.widthOfTextAtSize('ab', 8) + symbolFont.widthOfTextAtSize('→', 8),
            0.001,
        );
    });

    it('draws characters neither font can encode as ?', async () => {
        const builder = await PdfDocumentBuilder.create();

        assert.isApproximately(
            measureTextWidth('a\u{1F600}b', builder.fonts.regular, 8),
            builder.fonts.regular.widthOfTextAtSize('a?b', 8),
            0.001,
        );
    });

    it('draws characters outside WinAnsi with the Symbol font', async () => {
        const builder = await PdfDocumentBuilder.create();

        await builder.drawTextLine('a→b', {
            font: builder.fonts.regular,
            size: 10,
        });

        assert.isLengthExactly(removeDuplicates(getPageFontRefs(builder)), 2);
    });

    it('draws emojis as text in every kind of section', async () => {
        const loadedEmojis: string[] = [];
        const pdfBytes = await renderToPdf(
            [
                {
                    cardTitle: 'Card \u{1F600}',
                    sections: [
                        {
                            type: StructuredRenderSectionType.text,
                            text: `Text ${familyEmoji} ${flagEmoji} ${skinToneEmoji} ${keycapEmoji} \u00A9 \u2122 1 \u2665 \u2192 end`,
                        },
                        {
                            type: StructuredRenderSectionType.markdown,
                            sectionTitle: 'Section \u{1F601}',
                            markdown: [
                                '# Heading \u{1F602}',
                                '**bold \u{1F603}** *italic \u{1F604}* `code \u{1F605}` entity &#128518; end',
                                '- item \u{1F607}',
                                '| \u{1F608} head |\n|---|\n| \u{1F609} cell |',
                            ].join('\n\n'),
                        },
                        {
                            type: StructuredRenderSectionType.codeBlock,
                            syntax: 'text',
                            code: 'block \u{1F60A} end',
                        },
                        {
                            type: StructuredRenderSectionType.tag,
                            text: 'tag \u{1F60B} end',
                        },
                        {
                            type: StructuredRenderSectionType.table,
                            direction: StructuredRenderCellDirection.Horizontal,
                            headers: [
                                {
                                    key: 'example',
                                    text: {
                                        type: StructuredRenderSectionType.text,
                                        text: 'head \u{1F60C} end',
                                    },
                                },
                            ],
                            entries: [
                                {
                                    data: {
                                        example: {
                                            type: StructuredRenderSectionType.text,
                                            text: 'cell \u{1F60D} end',
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
            'emojis.pdf',
            {
                icons: {},
                pageHeader: {
                    height: 36,
                    create({fonts}) {
                        return () => {
                            return ({page, headerBounds}) => {
                                page.drawText('Header \u{1F60E} \u2192 end', {
                                    x: headerBounds.x,
                                    y: headerBounds.y + 10,
                                    font: fonts.bold,
                                    size: 10,
                                });
                            };
                        };
                    },
                },
                async loadEmojiPng(emoji) {
                    await wait({
                        milliseconds: 1,
                    });
                    loadedEmojis.push(emoji);
                    return exampleEmojiPng;
                },
            },
        );

        assert.deepEquals(await readPdfLines(pdfBytes), [
            'Header \u{1F60E} \u2192 end',
            'Card \u{1F600}',
            `Text ${familyEmoji} ${flagEmoji} ${skinToneEmoji} ${keycapEmoji} \u00A9 \u2122 1 \u2665 \u2192 end`,
            'Section \u{1F601}',
            'Heading \u{1F602}',
            'bold \u{1F603} italic \u{1F604} code \u{1F605} entity \u{1F606} end',
            '\u2022 item \u{1F607}',
            '\u{1F608} head',
            '\u{1F609} cell',
            'block \u{1F60A} end',
            'tag \u{1F60B} end',
            'head \u{1F60C} end',
            'cell \u{1F60D} end',
        ]);
        assert.deepEquals(
            loadedEmojis.toSorted(),
            [
                keycapEmoji,
                flagEmoji,
                skinToneEmoji,
                familyEmoji,
                ...createArray(15, (index) => String.fromCodePoint(0x1_f6_00 + index)),
            ].toSorted(),
        );
    });

    it('draws ? for each emoji without an image', async () => {
        async function renderText(loadEmojiPng: RenderPdfOptions['loadEmojiPng']) {
            return await readPdfLines(
                await renderToPdf(
                    {
                        type: StructuredRenderSectionType.text,
                        text: `a ${familyEmoji} ${flagEmoji} ${keycapEmoji} \u{1F600} \u00A9\uFE0F b`,
                    },
                    'missing-emojis.pdf',
                    {
                        icons: {},
                        loadEmojiPng,
                        pageHeader: {
                            height: 36,
                            create({fonts}) {
                                return () => {
                                    return ({page, headerBounds}) => {
                                        page.drawText(`Header ${familyEmoji} \u2192 end`, {
                                            x: headerBounds.x,
                                            y: headerBounds.y + 10,
                                            font: fonts.bold,
                                            size: 10,
                                        });
                                    };
                                };
                            },
                        },
                    },
                ),
            );
        }

        const withoutImages = [
            'Header ? \u2192 end',
            'a ? ? ? ? \u00A9 b',
        ];

        assert.deepEquals(await renderText(undefined), withoutImages);
        assert.deepEquals(await renderText(() => undefined), withoutImages);
        assert.deepEquals(
            await renderText((emoji) => (emoji === flagEmoji ? exampleEmojiPng : undefined)),
            [
                'Header ? \u2192 end',
                `a ? ${flagEmoji} ? ? \u00A9 b`,
            ],
        );
    });

    it('embeds each drawn emoji once', async () => {
        const pdfBytes = await renderToPdf(
            {
                type: StructuredRenderSectionType.text,
                text: `\u{1F600} ${flagEmoji} \u{1F600} ${flagEmoji}`,
                sources: [
                    {
                        type: StructuredRenderSectionType.source,
                        fileName: 'file.pdf',
                        quote: 'Not drawn \u{1F601}',
                    },
                ],
            },
            'embedded-emojis.pdf',
            {
                icons: {},
                loadEmojiPng() {
                    return exampleEmojiPng;
                },
            },
        );

        assert.strictEquals(await countPdfImages(pdfBytes), 2);
    });

    it('draws more emojis than fit in a single font', async () => {
        const emojis = createArray(400, (index) => String.fromCodePoint(0x1_f4_00 + index)).filter(
            (character) => /\p{Emoji_Presentation}/u.test(character),
        );
        assert.isAbove(emojis.length, 256);
        const pdfBytes = await renderToPdf(
            {
                type: StructuredRenderSectionType.text,
                text: emojis.join(''),
            },
            'many-emojis.pdf',
            {
                icons: {},
                loadEmojiPng() {
                    return exampleEmojiPng;
                },
            },
        );

        assert.strictEquals((await readPdfLines(pdfBytes)).join(''), emojis.join(''));
    });

    it('paints an emoji image on the text line, keeping its aspect ratio', async () => {
        /** A red pixel beside a blue pixel. */
        const widePng = Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAIAAAB7QOjdAAAAD0lEQVR4nGP4z8DAwPAfAAcAAf9+CLHQAAAAAElFTkSuQmCC',
            'base64',
        );
        const builder = await PdfDocumentBuilder.create({
            loadEmojiPng() {
                return widePng;
            },
        });
        await builder.loadEmojis('\u{1F600}');
        await builder.drawTextLine('a\u{1F600}b', {
            font: builder.fonts.regular,
            size: 100,
            x: 100,
            y: 500,
        });

        const expected = await PDFDocument.create();
        const font = await expected.embedFont(StandardFonts.Helvetica);
        const page = expected.addPage([
            builder.getPage().getWidth(),
            builder.getPage().getHeight(),
        ]);
        const emojiX = 100 + font.widthOfTextAtSize('a', 100);
        page.drawText('a', {
            x: 100,
            y: 500,
            size: 100,
            font,
        });
        /** The glyph square starts 15 below the baseline, and the image is centered in it. */
        page.drawImage(await expected.embedPng(widePng), {
            x: emojiX,
            y: 510,
            width: 100,
            height: 50,
        });
        page.drawText('b', {
            x: emojiX + 100,
            y: 500,
            size: 100,
            font,
        });

        const comparison = await compareImages({
            baseImageBuffer: await renderPdfToFirstPagePng(await builder.save()),
            currentImageBuffer: await renderPdfToFirstPagePng(await expected.save()),
        });
        assert.strictEquals(comparison.diffPixelCount, 0);
    });

    it('measures each emoji as a single square', async () => {
        const text = `a${familyEmoji}b${flagEmoji}`;
        const builder = await createEmojiBuilder(text);

        assert.isApproximately(
            measureTextWidth(text, builder.fonts.regular, 8),
            builder.fonts.regular.widthOfTextAtSize('ab', 8) + 16,
            0.001,
        );
    });

    it('never breaks a long word inside an emoji', async () => {
        const emojis = [
            familyEmoji,
            flagEmoji,
            skinToneEmoji,
            keycapEmoji,
        ];
        const builder = await createEmojiBuilder(emojis.join(''));

        assert.deepEquals(
            wrapText({
                text: emojis.join(''),
                font: builder.fonts.regular,
                fontSize: 10,
                maxWidth: 18,
            }),
            emojis,
        );
    });

    it('draws page header text where pdf-lib would', async () => {
        const pageHeader: PdfPageHeader = {
            height: 100,
            create({fonts}) {
                return () => {
                    return ({page, headerBounds}) => {
                        page.setFont(fonts.italic);
                        page.setFontSize(9);
                        page.moveTo(headerBounds.x, headerBounds.y + 90);
                        page.drawText('page defaults\nsecond line');
                        page.drawText('several words that wrap onto lines', {
                            x: headerBounds.x + 200,
                            y: headerBounds.y + 40,
                            font: fonts.bold,
                            size: 10,
                            lineHeight: 14,
                            maxWidth: 80,
                            characterSpacing: 1,
                            rotate: degrees(20),
                            xSkew: degrees(5),
                            ySkew: degrees(10),
                        });
                    };
                };
            },
        };
        async function readItems(pdfDocument: PDFDocument) {
            return (await readPdfText(await pdfDocument.save())).map((item) => {
                return {
                    text: item.str,
                    position: item.transform.map((value: number) => {
                        return round(value, {
                            digits: 3,
                        });
                    }),
                };
            });
        }

        const builder = await PdfDocumentBuilder.create({
            pageHeader,
        });

        const plainDocument = await PDFDocument.create();
        const getRenderer = await pageHeader.create({
            pdfDocument: plainDocument,
            fonts: {
                ...builder.fonts,
                bold: await plainDocument.embedFont(StandardFonts.HelveticaBold),
                italic: await plainDocument.embedFont(StandardFonts.HelveticaOblique),
            },
        });
        getRenderer({
            pageNumber: 1,
        })?.({
            page: plainDocument.addPage([
                builder.getPage().getWidth(),
                builder.getPage().getHeight(),
            ]),
            pageNumber: 1,
            headerBounds: {
                x: builder.contentX,
                y: builder.getCursorY(),
                width: builder.contentWidth,
                height: pageHeader.height,
            },
        });

        const plainText = await readItems(plainDocument);
        assert.isLengthAtLeast(plainText, 5);
        assert.deepEquals(await readItems(builder.pdfDoc), plainText);
    });

    it('draws page header text after an emoji without overlap', async () => {
        const builder = await PdfDocumentBuilder.create({
            pageHeader: {
                height: 100,
                create({fonts}) {
                    return () => {
                        return ({page}) => {
                            page.drawText('ab\u{1F600}cd', {
                                x: 50,
                                y: 700,
                                font: fonts.regular,
                                size: 10,
                                rotate: degrees(90),
                            });
                        };
                    };
                },
            },
            loadEmojiPng() {
                return exampleEmojiPng;
            },
        });
        const position = (await readPdfText(await builder.save()))
            .find((item) => item.str === 'cd')
            ?.transform.slice(4)
            .map((value: number) => {
                return round(value, {
                    digits: 3,
                });
            });

        assert.deepEquals(position, [
            50,
            round(710 + builder.fonts.regular.widthOfTextAtSize('ab', 10), {
                digits: 3,
            }),
        ]);
    });

    it('loads images only for characters styled as emojis', async () => {
        const loadedEmojis: string[] = [];
        const builder = await PdfDocumentBuilder.create({
            loadEmojiPng(emoji) {
                loadedEmojis.push(emoji);
                return exampleEmojiPng;
            },
        });
        await builder.loadEmojis(
            '\u00A9 \u00A9\uFE0E \u00A9\uFE0F \u2665 \u2665\uFE0E \u2665\uFE0F',
        );

        assert.deepEquals(loadedEmojis, [
            '\u00A9\uFE0F',
            '\u2665\uFE0F',
        ]);
    });

    it('asks only once for an emoji without an image', async () => {
        const loadedEmojis: string[] = [];
        const pdfBytes = await renderToPdf(
            [
                {
                    type: StructuredRenderSectionType.text,
                    text: createArray(160, () => 'Line \u{1F600}').join('\n'),
                },
                {
                    type: StructuredRenderSectionType.markdown,
                    markdown: 'Markdown \u{1F600}',
                },
            ],
            'repeated-emoji.pdf',
            {
                icons: {},
                pageHeader: {
                    height: 36,
                    create({fonts}) {
                        return () => {
                            return ({page}) => {
                                page.drawText('Header \u{1F600}', {
                                    font: fonts.bold,
                                });
                            };
                        };
                    },
                },
                loadEmojiPng(emoji) {
                    loadedEmojis.push(emoji);
                    return undefined;
                },
            },
        );

        assert.isLengthAtLeast((await PDFDocument.load(pdfBytes)).getPages(), 2);
        assert.deepEquals(loadedEmojis, ['\u{1F600}']);
    });

    it('limits how many emojis load at the same time', async () => {
        const emojis = createArray(60, (index) => String.fromCodePoint(0x1_f6_00 + index));
        const activeCounts: number[] = [];
        const active = new Set<string>();
        const builder = await PdfDocumentBuilder.create({
            async loadEmojiPng(emoji) {
                active.add(emoji);
                activeCounts.push(active.size);
                await wait({
                    milliseconds: 1,
                });
                active.delete(emoji);
                return exampleEmojiPng;
            },
        });
        await builder.loadEmojis(emojis);

        assert.isLengthExactly(activeCounts, emojis.length);
        assert.isBelow(Math.max(...activeCounts), emojis.length / 2);
    });

    it('draws an emoji in the source string', async () => {
        const pdfBytes = await renderToPdf(
            {
                type: StructuredRenderSectionType.text,
                text: 'text',
                sources: [
                    {
                        type: StructuredRenderSectionType.source,
                        fileName: 'file.pdf',
                        quote: 'quote',
                    },
                ],
            },
            'source-emoji.pdf',
            {
                icons: {},
                sourceString: 'Origin \u{1F600}',
                loadEmojiPng() {
                    return exampleEmojiPng;
                },
            },
        );

        assert.isIn('Origin \u{1F600}', (await readPdfLines(pdfBytes)).join('\n'));
    });

    it('fails when an emoji fails to load during a page break before an image', async () => {
        await assert.throws(
            renderToPdf(
                {
                    type: StructuredRenderSectionType.markdown,
                    markdown: [
                        ...createArray(48, () => 'Line'),
                        `![alt text](data:image/png;base64,${tallPng.toString('base64')})`,
                    ].join('\n\n'),
                },
                'failed-emoji.pdf',
                {
                    icons: {},
                    pageHeader: {
                        height: 36,
                        create({fonts}) {
                            return ({pageNumber}) => {
                                return ({page}) => {
                                    page.drawText(pageNumber === 1 ? 'Header' : '\u{1F600}', {
                                        font: fonts.bold,
                                    });
                                };
                            };
                        },
                    },
                    loadEmojiPng() {
                        throw new Error('Failed to load emoji.');
                    },
                },
            ),
            {
                matchMessage: 'Failed to load emoji.',
            },
        );
    });

    it('draws page header emojis in the default font of the page', async () => {
        const builder = await PdfDocumentBuilder.create({
            pageHeader: {
                height: 36,
                create() {
                    return () => {
                        return ({page}) => {
                            page.getFont();
                            page.drawText('Header \u{1F600}');
                        };
                    };
                },
            },
            loadEmojiPng() {
                return exampleEmojiPng;
            },
        });

        assert.deepEquals(await readPdfLines(await builder.save()), ['Header \u{1F600}']);
    });

    it('includes emojis when a page header measures text', async () => {
        const measuredWidths: number[] = [];
        const builder = await PdfDocumentBuilder.create({
            pageHeader: {
                height: 36,
                create({fonts}) {
                    return () => {
                        return ({page}) => {
                            page.drawText('\u{1F600}');
                            measuredWidths.push(fonts.regular.widthOfTextAtSize('a \u{1F600}', 10));
                        };
                    };
                },
            },
            loadEmojiPng() {
                return exampleEmojiPng;
            },
        });

        assert.isApproximately(
            measuredWidths.at(-1) ?? 0,
            builder.fonts.regular.widthOfTextAtSize('a ', 10) + 10,
            0.001,
        );
    });

    it('draws page header text that alternates between fonts without slowing down', async () => {
        const duration = await measureExecutionDuration(async () => {
            await PdfDocumentBuilder.create({
                pageHeader: {
                    height: 36,
                    create({fonts}) {
                        return () => {
                            return ({page}) => {
                                page.drawText('a\u2192'.repeat(4000), {
                                    font: fonts.regular,
                                });
                            };
                        };
                    },
                },
            });
        });

        assert.isBelow(duration.milliseconds, 5000);
    });

    it('splits a word full of variation selectors without slowing down', async () => {
        const builder = await PdfDocumentBuilder.create();
        const word = `${'a'.repeat(200)}${'\uFE0F'.repeat(20_000)}`;
        const duration = measureExecutionDuration(() => {
            assert.strictEquals(
                splitWordToFit({
                    word,
                    font: builder.fonts.regular,
                    fontSize: 10,
                    maxWidth: 100,
                }).join(''),
                word,
            );
        });

        assert.isBelow(duration.milliseconds, 5000);
    });

    it('stops drawing a line at the page edge', async () => {
        const builder = await PdfDocumentBuilder.create();
        const text = 'a→'.repeat(2000);

        await builder.drawTextLine(text, {
            font: builder.fonts.regular,
            size: 10,
        });

        /** Every character starts a new font run, so drawing them all would add one entry each. */
        assert.isBelow(getPageFontRefs(builder).length, text.length / 10);
    });

    it('splits a word wider than the max width into pieces that fit', async () => {
        const builder = await PdfDocumentBuilder.create();
        const word = 'a'.repeat(200);
        const pieces = splitWordToFit({
            word,
            font: builder.fonts.regular,
            fontSize: 10,
            maxWidth: 100,
        });

        assert.isLengthAtLeast(pieces, 2);
        assert.strictEquals(pieces.join(''), word);
        pieces.forEach((piece) => {
            assert.isAtMost(measureTextWidth(piece, builder.fonts.regular, 10), 100);
        });
        assert.deepEquals(
            splitWordToFit({
                word: 'short',
                font: builder.fonts.regular,
                fontSize: 10,
                maxWidth: 100,
            }),
            [
                'short',
            ],
        );
    });

    it('wraps whole words and breaks words wider than the max width', async () => {
        const builder = await PdfDocumentBuilder.create();
        const lines = wrapText({
            text: `one two ${'a'.repeat(200)}`,
            font: builder.fonts.regular,
            fontSize: 10,
            maxWidth: 100,
        });

        assert.strictEquals(lines[0], 'one two');
        assert.isLengthAtLeast(lines, 3);
        lines.forEach((line) => {
            assert.isAtMost(measureTextWidth(line, builder.fonts.regular, 10), 100);
        });
    });

    it('grows a table row to fit its tallest wrapped cell', async () => {
        const builder = await PdfDocumentBuilder.create();
        const cellPadding = 3;
        const fontSize = 10;

        async function measureRowHeight(cells: ReadonlyArray<string>) {
            const cursorY = builder.getCursorY();
            await drawTableRow({
                cells,
                columnWidths: [
                    100,
                    100,
                ],
                builder,
                cellPadding,
                isHeader: false,
                styleConfig: {
                    font: builder.fonts.regular,
                    size: fontSize,
                    color: rgb(0, 0, 0),
                },
            });
            return cursorY - builder.getCursorY();
        }

        assert.isAbove(
            await measureRowHeight([
                'a',
                'many short words that need several lines in this column',
            ]),
            await measureRowHeight([
                'a',
                'b',
            ]),
        );
    });

    it('wraps a tag wider than the content width', async () => {
        const builder = await PdfDocumentBuilder.create();

        async function measureTagHeight(text: string) {
            const cursorY = builder.getCursorY();
            await renderSectionToPdf(
                {
                    type: StructuredRenderSectionType.tag,
                    text,
                },
                builder,
                defaultRenderOptions,
            );
            return cursorY - builder.getCursorY();
        }

        assert.isAbove(
            await measureTagHeight(createArray(100, () => 'word').join(' ')),
            await measureTagHeight('word'),
        );
    });

    it('sizes columns proportionally to their full text when everything fits', async () => {
        const builder = await PdfDocumentBuilder.create();
        const columnWidths = computeTableColumnWidths({
            columns: [
                [
                    {
                        text: 'a',
                        font: builder.fonts.regular,
                    },
                ],
                [
                    {
                        text: 'a b c',
                        font: builder.fonts.regular,
                    },
                ],
            ],
            availableWidth: 400,
            cellPadding: 0,
            fontSize: 10,
        });

        assert.isApproximately((columnWidths[0] ?? 0) + (columnWidths[1] ?? 0), 400, 0.001);
        assert.isApproximately(
            (columnWidths[0] ?? 0) / (columnWidths[1] ?? 0),
            measureTextWidth('a', builder.fonts.regular, 10) /
                measureTextWidth('a b c', builder.fonts.regular, 10),
            0.001,
        );
    });

    it('shrinks columns proportionally to their longest word when even those overflow', async () => {
        const builder = await PdfDocumentBuilder.create();
        const columnWidths = computeTableColumnWidths({
            columns: [
                [
                    {
                        text: 'aa a',
                        font: builder.fonts.regular,
                    },
                ],
                [
                    {
                        text: 'aaaa a',
                        font: builder.fonts.regular,
                    },
                ],
            ],
            availableWidth: 3,
            cellPadding: 0,
            fontSize: 10,
        });

        assert.isApproximately(columnWidths[0] ?? 0, 1, 0.001);
        assert.isApproximately(columnWidths[1] ?? 0, 2, 0.001);
    });

    it('keeps short unbreakable columns at least as wide as their word', async () => {
        const builder = await PdfDocumentBuilder.create();
        const fontSize = 10;
        const cellPadding = 3;
        const sentence =
            'Mild cognitive impairment noted during the most recent assessment, with follow up recommended in three months.';
        const columnTexts = [
            [
                'Condition',
                sentence,
            ],
            [
                'ICD10',
                'R41.82',
            ],
            [
                'Date',
                '2026-11-29',
            ],
            [
                'Severity',
                sentence,
            ],
        ];

        const columnWidths = computeTableColumnWidths({
            columns: columnTexts.map(
                ([
                    header,
                    cell,
                ]) => {
                    return [
                        {
                            text: header || '',
                            font: builder.fonts.bold,
                        },
                        {
                            text: cell || '',
                            font: builder.fonts.regular,
                        },
                    ];
                },
            ),
            availableWidth: builder.contentWidth,
            cellPadding,
            fontSize,
        });

        assert.isApproximately(
            columnWidths.reduce((sum, width) => sum + width, 0),
            builder.contentWidth,
            0.001,
        );
        assert.isAtLeast(
            columnWidths[1] ?? 0,
            measureTextWidth('R41.82', builder.fonts.regular, fontSize) + cellPadding * 2,
        );
        assert.isAtLeast(
            columnWidths[2] ?? 0,
            measureTextWidth('2026-11-29', builder.fonts.regular, fontSize) + cellPadding * 2,
        );
    });

    /**
     * This test is used to manually verify what the generated PDF looks like. The output i saved
     * into the test-files directory.
     */
    it('renders with screenshot comparison', async (testContext) => {
        const pdfFileName = extractTestNameAsDir(testContext) + '.pdf';
        const pngFileName = extractTestNameAsDir(testContext) + '.png';
        const comparisonOutputPath = join(testComparisonDirPath, pngFileName);

        const pdfBytes = await renderToPdf(exampleCard, 'test', {
            icons: exampleIcons,
        });

        await mkdir(testOutputDirPath, {
            recursive: true,
        });
        await writeFile(join(testOutputDirPath, pdfFileName), pdfBytes);

        const pngBuffer = await renderPdfToFirstPagePng(pdfBytes);
        const testPngPath = join(testOutputDirPath, pngFileName);
        await writeFile(testPngPath, pngBuffer);

        if (!existsSync(comparisonOutputPath)) {
            await cp(testPngPath, comparisonOutputPath);
        }

        assert.isTrue(
            (
                await compareImages({
                    baseImageBuffer: await readFile(testPngPath),
                    currentImageBuffer: await readFile(comparisonOutputPath),
                })
            ).passed,
        );
    });

    it('embeds images from online sources', async (testContext) => {
        const pdfFileName = extractTestNameAsDir(testContext) + '.pdf';
        const pngFileName = extractTestNameAsDir(testContext) + '.png';
        const comparisonOutputPath = join(testComparisonDirPath, pngFileName);

        const dataWithImage: StructuredRenderData<never> = [
            {
                cardTitle: 'Image Embedding',
                sections: [
                    {
                        type: StructuredRenderSectionType.text,
                        text: 'An image should appear below.',
                    },
                    {
                        type: StructuredRenderSectionType.markdown,
                        markdown:
                            '![TypeScript logo](https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/250px-Typescript_logo_2020.svg.png)',
                    },
                    {
                        type: StructuredRenderSectionType.text,
                        text: 'Text after the image.',
                    },
                ],
            },
        ];

        const pdfBytes = await renderToPdf(dataWithImage, 'test', {
            icons: {},
        });

        await mkdir(testOutputDirPath, {
            recursive: true,
        });
        await writeFile(join(testOutputDirPath, pdfFileName), pdfBytes);

        const pngBuffer = await renderPdfToFirstPagePng(pdfBytes);
        const testPngPath = join(testOutputDirPath, pngFileName);
        await writeFile(testPngPath, pngBuffer);

        if (!existsSync(comparisonOutputPath)) {
            await cp(testPngPath, comparisonOutputPath);
        }

        assert.isTrue(
            (
                await compareImages({
                    baseImageBuffer: await readFile(testPngPath),
                    currentImageBuffer: await readFile(comparisonOutputPath),
                })
            ).passed,
        );
    });
});
