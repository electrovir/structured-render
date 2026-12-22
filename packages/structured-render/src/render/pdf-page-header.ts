import {type MaybePromise} from '@augment-vir/common';
import {type PDFDocument, type PDFFont, type PDFPage} from '@cantoo/pdf-lib';

/**
 * The built-in PDF fonts available to a page header.
 *
 * @category Internal
 */
export type PdfPageHeaderFonts = Readonly<{
    regular: PDFFont;
    bold: PDFFont;
    italic: PDFFont;
    boldItalic: PDFFont;
    mono: PDFFont;
    monoBold: PDFFont;
}>;

/**
 * The rectangular area reserved for a page header, using PDF coordinates.
 *
 * @category Internal
 */
export type PdfPageHeaderBounds = Readonly<{
    x: number;
    y: number;
    width: number;
    height: number;
}>;

/**
 * Values available while preparing a PDF page header once per document.
 *
 * @category Internal
 */
export type PdfPageHeaderCreateContext = Readonly<{
    pdfDocument: PDFDocument;
    fonts: PdfPageHeaderFonts;
}>;

/**
 * Values available while rendering a PDF page header for an individual page.
 *
 * @category Internal
 */
export type PdfPageHeaderRenderContext = Readonly<{
    page: PDFPage;
    pageNumber: number;
    headerBounds: PdfPageHeaderBounds;
}>;

/**
 * Draws a header selected for a single PDF page. When `loadEmojiPng` is set, this first runs on a
 * throwaway page to find out which emojis to load, so it runs twice per page and should only draw.
 *
 * @category Internal
 */
export type PdfPageHeaderRenderer = (context: Readonly<PdfPageHeaderRenderContext>) => void;

/**
 * Selects whether a page has a header and, if it does, supplies its drawer.
 *
 * @category Internal
 */
export type PdfPageHeaderCallback = (
    context: Readonly<{pageNumber: number}>,
) => PdfPageHeaderRenderer | undefined;

/**
 * A consumer-defined header. Its height is reserved above report content only on pages whose
 * callback returns a drawer, which receives the raw pdf-lib page for custom drawing.
 *
 * @category Internal
 */
export type PdfPageHeader = Readonly<{
    height: number;
    /**
     * Prepares resources once before Structured Render creates the first PDF page. Header emojis
     * aren't loaded yet at this point, so measure text that may contain them in the page drawer
     * instead.
     */
    create(
        this: void,
        context: Readonly<PdfPageHeaderCreateContext>,
    ): MaybePromise<PdfPageHeaderCallback>;
}>;
