import {type Color, type PDFFont} from '@cantoo/pdf-lib';
import {type Token, type Tokens, marked} from 'marked';
import {
    type PdfDocumentBuilder,
    computeTableColumnWidths,
    drawTableRow,
    getPdfColors,
    measureTextWidth,
    pdfFontSizes,
    sectionGap,
    splitWordToFit,
} from './pdf-document-builder.js';

/** Render a markdown string to PDF draw calls using marked's lexer. */
export async function renderMarkdownTokensToPdf(
    markdown: string,
    builder: PdfDocumentBuilder,
): Promise<void> {
    const tokens = marked.lexer(markdown);
    /** The lexer decodes HTML entities, which can reveal emojis that aren't in the raw markdown. */
    await builder.loadEmojis(tokens);
    await renderBlockTokens(tokens, builder);
}

async function renderBlockTokens(
    tokens: ReadonlyArray<Token>,
    builder: PdfDocumentBuilder,
): Promise<void> {
    for (const token of tokens) {
        await renderBlockToken(token, builder);
    }
}

async function renderBlockToken(token: Token, builder: PdfDocumentBuilder): Promise<void> {
    if (token.type === 'heading') {
        const headingToken = token as Tokens.Heading;
        const fontSize = getHeadingFontSize(headingToken.depth);
        const lineH = builder.lineHeight(fontSize);

        await builder.ensureSpace(lineH + sectionGap);
        builder.advanceCursor(sectionGap / 2);

        const segments = await flattenInlineTokens(headingToken.tokens, builder, {
            bold: true,
        });
        await renderTextSegments({
            segments,
            builder,
            fontSize,
            maxWidth: builder.contentWidth,
        });

        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'paragraph') {
        const paragraphToken = token as Tokens.Paragraph;
        const segments = await flattenInlineTokens(paragraphToken.tokens, builder, {});

        /** Check for image-only paragraphs. */
        const imageSegments = segments.filter((segment) => segment.isImage);

        if (imageSegments.length > 0) {
            for (const segment of imageSegments) {
                if (segment.imageUrl) {
                    await renderImageFromUrl({
                        url: segment.imageUrl,
                        altText: segment.text,
                        builder,
                    });
                }
            }

            /** Render any remaining non-image text. */
            const textSegments = segments.filter((segment) => !segment.isImage);

            if (textSegments.length > 0) {
                await renderTextSegments({
                    segments: textSegments,
                    builder,
                    fontSize: pdfFontSizes.body,
                    maxWidth: builder.contentWidth,
                });
            }
        } else {
            await renderTextSegments({
                segments,
                builder,
                fontSize: pdfFontSizes.body,
                maxWidth: builder.contentWidth,
            });
        }

        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'code') {
        const codeToken = token as Tokens.Code;
        const padding = 8;
        const codeHeight = builder.measureWrappedTextHeight(codeToken.text, {
            font: builder.fonts.mono,
            size: pdfFontSizes.code,
            maxWidth: builder.contentWidth - padding * 2,
        });
        const totalHeight = codeHeight + padding * 2;

        await builder.ensureSpace(Math.min(totalHeight, builder.lineHeight(pdfFontSizes.code) * 3));

        builder.drawRect({
            x: builder.contentX,
            y: builder.getCursorY() - totalHeight,
            width: builder.contentWidth,
            height: totalHeight,
            fillColor: (await getPdfColors()).codeBackground,
        });

        const savedY = builder.getCursorY();
        builder.advanceCursor(padding);

        await builder.drawWrappedText(codeToken.text, {
            font: builder.fonts.mono,
            size: pdfFontSizes.code,
            x: builder.contentX + padding,
            maxWidth: builder.contentWidth - padding * 2,
        });

        const consumed = savedY - builder.getCursorY();

        if (consumed < totalHeight) {
            builder.advanceCursor(totalHeight - consumed);
        }

        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'blockquote') {
        const blockquoteToken = token as Tokens.Blockquote;
        const indent = 20;
        const barWidth = 3;

        const savedContentX = builder.contentX;
        const savedContentWidth = builder.contentWidth;

        /** Temporarily adjust content area for indentation. */
        (builder as {contentX: number}).contentX = savedContentX + indent;
        (builder as {contentWidth: number}).contentWidth = savedContentWidth - indent;

        const startY = builder.getCursorY();

        await renderBlockTokens(blockquoteToken.tokens, builder);

        const endY = builder.getCursorY();
        const barHeight = startY - endY;

        /** Draw the left bar. */
        builder.drawRect({
            x: savedContentX + 4,
            y: endY,
            width: barWidth,
            height: barHeight,
            fillColor: (await getPdfColors()).lightGray,
        });

        /** Restore content area. */
        (builder as {contentX: number}).contentX = savedContentX;
        (builder as {contentWidth: number}).contentWidth = savedContentWidth;

        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'list') {
        const listToken = token as Tokens.List;

        for (const [
            index,
            item,
        ] of listToken.items.entries()) {
            const bulletIndent = 15;
            const bullet = listToken.ordered ? `${(listToken.start || 1) + index}.` : '\u2022';
            const lineH = builder.lineHeight(pdfFontSizes.body);

            await builder.ensureSpace(lineH);

            await builder.drawTextLine(bullet, {
                font: builder.fonts.regular,
                size: pdfFontSizes.body,
            });

            const segments = await flattenBlockToInlineSegments(item.tokens, builder);
            await renderTextSegments({
                segments,
                builder,
                fontSize: pdfFontSizes.body,
                maxWidth: builder.contentWidth - bulletIndent,
                startX: builder.contentX + bulletIndent,
            });
        }

        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'hr') {
        await builder.ensureSpace(sectionGap);
        builder.advanceCursor(sectionGap / 2);
        await builder.drawLine({
            x1: builder.contentX,
            y1: builder.getCursorY(),
            x2: builder.contentX + builder.contentWidth,
            y2: builder.getCursorY(),
            color: (await getPdfColors()).lightGray,
            thickness: 1,
        });
        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'table') {
        await renderMarkdownTable(token as Tokens.Table, builder);
        builder.advanceCursor(sectionGap / 2);
    } else if (token.type === 'html') {
        /** Strip HTML tags and render as plain text. */
        const plainText = (token as Tokens.HTML).text.replace(/<[^<>]*>/g, '').trim();

        if (plainText) {
            await builder.drawWrappedText(plainText, {
                font: builder.fonts.regular,
                size: pdfFontSizes.small,
                color: (await getPdfColors()).gray,
            });
        }
    } else if (token.type === 'space') {
        builder.advanceCursor(sectionGap / 3);
    } else if ('text' in token && typeof token.text === 'string' && token.text.trim()) {
        /** For unhandled token types, attempt to render raw text. */
        await builder.drawWrappedText(token.text, {
            font: builder.fonts.regular,
            size: pdfFontSizes.body,
        });
    }
}

type TextSegment = {
    text: string;
    font: PDFFont;
    color: Color;
    isImage?: boolean | undefined;
    imageUrl?: string | undefined;
};

/** Flatten inline tokens into a flat list of text segments with font/color info. */
async function flattenInlineTokens(
    tokens: ReadonlyArray<Token>,
    builder: PdfDocumentBuilder,
    context: Readonly<{
        bold?: boolean | undefined;
        italic?: boolean | undefined;
        code?: boolean | undefined;
        color?: Color | undefined;
    }>,
): Promise<TextSegment[]> {
    const segments: TextSegment[] = [];

    const colors = await getPdfColors();

    for (const token of tokens) {
        if (token.type === 'text') {
            const textToken = token as Tokens.Text;
            segments.push({
                text: textToken.text,
                font: getInlineFont(builder, context),
                color: context.color || colors.black,
            });

            if (textToken.tokens) {
                segments.push(...(await flattenInlineTokens(textToken.tokens, builder, context)));
            }
        } else if (token.type === 'strong') {
            segments.push(
                ...(await flattenInlineTokens((token as Tokens.Strong).tokens, builder, {
                    ...context,
                    bold: true,
                })),
            );
        } else if (token.type === 'em') {
            segments.push(
                ...(await flattenInlineTokens((token as Tokens.Em).tokens, builder, {
                    ...context,
                    italic: true,
                })),
            );
        } else if (token.type === 'codespan') {
            segments.push({
                text: (token as Tokens.Codespan).text,
                font: builder.fonts.mono,
                color: context.color || colors.black,
            });
        } else if (token.type === 'link') {
            segments.push(
                ...(await flattenInlineTokens((token as Tokens.Link).tokens, builder, {
                    ...context,
                    color: colors.blue,
                })),
            );
        } else if (token.type === 'image') {
            const imageToken = token as Tokens.Image;
            segments.push({
                text: imageToken.text || imageToken.title || '[image]',
                font: builder.fonts.regular,
                color: colors.black,
                isImage: true,
                imageUrl: imageToken.href,
            });
        } else if (token.type === 'br') {
            segments.push({
                text: '\n',
                font: getInlineFont(builder, context),
                color: context.color || colors.black,
            });
        } else if (token.type === 'del') {
            segments.push(
                ...(await flattenInlineTokens((token as Tokens.Del).tokens, builder, {
                    ...context,
                    color: colors.gray,
                })),
            );
        } else if ('text' in token && typeof token.text === 'string') {
            segments.push({
                text: token.text,
                font: getInlineFont(builder, context),
                color: context.color || colors.black,
            });
        }
    }

    return segments;
}

/** Flatten block tokens (like paragraphs in a list item) into inline segments. */
async function flattenBlockToInlineSegments(
    tokens: ReadonlyArray<Token>,
    builder: PdfDocumentBuilder,
): Promise<TextSegment[]> {
    const segments: TextSegment[] = [];

    for (const token of tokens) {
        if (token.type === 'text' || token.type === 'paragraph') {
            const typedToken = token as Tokens.Text | Tokens.Paragraph;

            if (typedToken.tokens) {
                segments.push(...(await flattenInlineTokens(typedToken.tokens, builder, {})));
            } else {
                segments.push({
                    text: typedToken.text,
                    font: builder.fonts.regular,
                    color: (await getPdfColors()).black,
                });
            }
        } else if ('text' in token && typeof token.text === 'string') {
            segments.push({
                text: token.text,
                font: builder.fonts.regular,
                color: (await getPdfColors()).black,
            });
        }
    }

    return segments;
}

/** Render text segments with word wrapping, handling font/color changes across segments. */
async function renderTextSegments({
    segments,
    builder,
    fontSize,
    maxWidth,
    startX,
}: Readonly<{
    segments: ReadonlyArray<TextSegment>;
    builder: PdfDocumentBuilder;
    fontSize: number;
    maxWidth: number;
    startX?: number;
}>): Promise<void> {
    const effectiveX = startX ?? builder.contentX;
    const lineH = builder.lineHeight(fontSize);
    let currentLineX = effectiveX;

    /** Combine all segments into words with their formatting. */
    type FormattedWord = {
        text: string;
        font: PDFFont;
        color: Color;
    };

    const formattedWords: FormattedWord[] = [];

    segments.forEach((segment) => {
        if (segment.isImage) {
            return;
        }

        const words = segment.text.split(/(\s+)/);

        words.forEach((word) => {
            if (word) {
                splitWordToFit({
                    word,
                    font: segment.font,
                    fontSize,
                    maxWidth,
                }).forEach((piece) => {
                    formattedWords.push({
                        text: piece,
                        font: segment.font,
                        color: segment.color,
                    });
                });
            }
        });
    });

    type LineEntry = FormattedWord & {x: number};
    let currentLine: LineEntry[] = [];
    let lineWidth = 0;

    async function flushLine(): Promise<void> {
        if (currentLine.length === 0) {
            return;
        }

        await builder.ensureSpace(lineH);

        for (const entry of currentLine) {
            await builder.drawTextLine(entry.text, {
                font: entry.font,
                size: fontSize,
                color: entry.color,
                x: entry.x,
            });
        }

        builder.advanceCursor(lineH);
        currentLine = [];
        lineWidth = 0;
        currentLineX = effectiveX;
    }

    for (const formattedWord of formattedWords) {
        if (formattedWord.text === '\n') {
            await flushLine();
            continue;
        }

        const wordWidth = measureTextWidth(formattedWord.text, formattedWord.font, fontSize);

        if (
            lineWidth + wordWidth > maxWidth &&
            currentLine.length > 0 &&
            formattedWord.text.trim()
        ) {
            await flushLine();
        }

        currentLine.push({
            ...formattedWord,
            x: currentLineX + lineWidth,
        });
        lineWidth += wordWidth;
    }

    await flushLine();
}

function getInlineFont(
    builder: PdfDocumentBuilder,
    context: Readonly<{
        bold?: boolean | undefined;
        italic?: boolean | undefined;
        code?: boolean | undefined;
    }>,
): PDFFont {
    if (context.code) {
        return builder.fonts.mono;
    } else if (context.bold && context.italic) {
        return builder.fonts.boldItalic;
    } else if (context.bold) {
        return builder.fonts.bold;
    } else if (context.italic) {
        return builder.fonts.italic;
    } else {
        return builder.fonts.regular;
    }
}

function getHeadingFontSize(depth: number): number {
    if (depth === 1) {
        return pdfFontSizes.h1;
    } else if (depth === 2) {
        return pdfFontSizes.h2;
    } else if (depth === 3) {
        return pdfFontSizes.h3;
    } else {
        return pdfFontSizes.body;
    }
}

async function renderMarkdownTable(
    tableToken: Tokens.Table,
    builder: PdfDocumentBuilder,
): Promise<void> {
    const cellPadding = 2;

    const columnWidths = computeTableColumnWidths({
        columns: tableToken.header.map((headerCell, colIndex) => {
            return [
                {
                    text: headerCell.text,
                    font: builder.fonts.bold,
                },
                ...tableToken.rows.map((row) => {
                    return {
                        text: row[colIndex]?.text || '',
                        font: builder.fonts.regular,
                    };
                }),
            ];
        }),
        availableWidth: builder.contentWidth,
        cellPadding,
        fontSize: pdfFontSizes.body,
    });

    const styleConfig = {
        font: builder.fonts.regular,
        size: pdfFontSizes.body,
        color: (await getPdfColors()).black,
    };

    await drawTableRow({
        cells: tableToken.header.map((headerCell) => headerCell.text),
        columnWidths,
        builder,
        cellPadding,
        isHeader: true,
        styleConfig,
    });

    for (const row of tableToken.rows) {
        await drawTableRow({
            cells: row.map((cell) => cell.text),
            columnWidths,
            builder,
            cellPadding,
            isHeader: false,
            styleConfig,
        });
    }
}

async function renderImageFromUrl({
    url,
    altText,
    builder,
}: Readonly<{url: string; altText: string; builder: PdfDocumentBuilder}>): Promise<void> {
    const image = await embedImageFromUrl(url, builder);

    if (!image) {
        await builder.drawWrappedText(`[${altText}]`, {
            font: builder.fonts.italic,
            size: pdfFontSizes.body,
            color: (await getPdfColors()).gray,
        });
        return;
    }

    const maxWidth = builder.contentWidth;
    const maxHeight = 300;
    const scale = Math.min(maxWidth / image.width, maxHeight / image.height, 1);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;

    await builder.ensureSpace(drawHeight + sectionGap);

    builder.getPage().drawImage(image, {
        x: builder.contentX,
        y: builder.getCursorY() - drawHeight,
        width: drawWidth,
        height: drawHeight,
    });

    builder.advanceCursor(drawHeight + sectionGap / 2);
}

/** Returns `undefined` if the image can't be fetched or isn't a readable PNG or JPEG. */
async function embedImageFromUrl(url: string, builder: PdfDocumentBuilder) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            return undefined;
        }

        const contentType = response.headers.get('content-type') || '';
        const imageBytes = new Uint8Array(await response.arrayBuffer());

        if (contentType.includes('png')) {
            return await builder.pdfDoc.embedPng(imageBytes);
        } else if (contentType.includes('jpeg') || contentType.includes('jpg')) {
            return await builder.pdfDoc.embedJpg(imageBytes);
        }

        /** Try PNG first, fall back to JPEG. */
        try {
            return await builder.pdfDoc.embedPng(imageBytes);
        } catch {
            return await builder.pdfDoc.embedJpg(imageBytes);
        }
    } catch {
        return undefined;
    }
}
