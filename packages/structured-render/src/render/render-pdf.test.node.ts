import {assert} from '@augment-vir/assert';
import {createArray, removeDuplicates} from '@augment-vir/common';
import {describe, extractTestNameAsDir, it} from '@augment-vir/test';
import {ColorTypes, PDFDict, PDFDocument, PDFName, rgb, StandardFonts} from '@cantoo/pdf-lib';
import {compareImages} from '@virmator/test/dist/web-screenshot-plugin/compare-images.js';
import {existsSync} from 'node:fs';
import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {pdf} from 'pdf-to-img';
import {ViraColorVariant} from 'vira';
import {renderToPdf, StructuredRenderSectionType, type StructuredRenderData} from '../index.js';
import {exampleCard, exampleIcons} from '../structured-render-data/structured-render-data.mock.js';
import {
    computeTableColumnWidths,
    drawTableRow,
    measureTextWidth,
    PdfDocumentBuilder,
    splitWordToFit,
    wrapText,
} from './pdf/pdf-document-builder.js';
import {getPdfTagColors, renderSectionToPdf} from './pdf/pdf-section-renderers.js';
import {defaultRenderOptions} from './render-types.js';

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
            .map(String) ?? []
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

        builder.newPage();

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
