import {assertWrap} from '@augment-vir/assert';
import {
    arrayToObject,
    awaitedBlockingMap,
    awaitedForEach,
    chunkArray,
    createArray,
} from '@augment-vir/common';
import {type PDFDocument, type PDFFont} from '@cantoo/pdf-lib';
import {type RenderPdfOptions} from '../render-types.js';

// cspell:words keycap keycaps beginbfchar endbfchar cmap flate procs findresource begincmap endcmap begincodespacerange endcodespacerange currentdict defineresource

/**
 * Matches the same emojis that `Intl.Segmenter` keeps together as one grapheme: flags, keycaps, and
 * pictographs with any skin tone, variation selector, tag, or ZWJ parts.
 */
const emojiPatternSource = [
    String.raw`\p{Regional_Indicator}{2}\p{M}*`,
    String.raw`[\d#*]\uFE0F?\u20E3`,
    String.raw`[\p{Extended_Pictographic}\p{Emoji_Modifier}](?:[\p{M}\p{Emoji_Modifier}\u{E0020}-\u{E007F}]|\u200D\p{Extended_Pictographic}?)*`,
].join('|');
const characterPattern = new RegExp(`${emojiPatternSource}|.`, 'gsu');
const emojiPattern = new RegExp(`^(?:${emojiPatternSource})$`, 'u');

/** Splits text into code points, except that each emoji stays whole. */
export function splitIntoCharacters(text: string): string[] {
    return text.match(characterPattern) || [];
}

/** Includes characters that are usually plain text, like `©`. Excludes plain digits. */
export function isEmoji(character: string) {
    return emojiPattern.test(character);
}

/** False for characters that default to a plain text style, like `©`, unless U+FE0F follows them. */
export function hasEmojiStyle(character: string) {
    return /[\uFE0F\p{Emoji_Presentation}]/u.test(character);
}

/** The width and height of every emoji glyph, in the font's own units. */
const glyphSize = 1000;

/** How far below the text baseline emojis start, in the font's own units. */
const glyphDescent = 150;

/** Type 3 fonts use single-byte character codes. */
const maxGlyphsPerFont = 256;

/** The PDF specification caps each `beginbfchar` block at this many entries. */
const maxEntriesPerCmapBlock = 100;

/** Text can contain thousands of distinct emojis, and loading each one may be a network request. */
const maxConcurrentLoads = 16;

type EmojiGlyph = {
    emoji: string;
    png: Uint8Array;
};

/** Loads emoji images and provides PDF fonts that draw them. */
export type PdfEmojiFonts = {
    /**
     * Get the font that draws the given emoji. An emoji that hasn't been loaded yet returns
     * `undefined`, same as an emoji without an image, and gets queued for `loadQueued`.
     */
    getFont(emoji: string): PDFFont | undefined;
    /** Load the image of every emoji that `getFont` was called with before it was loaded. */
    loadQueued(): Promise<void>;
};

export function createPdfEmojiFonts(
    pdfDoc: PDFDocument,
    loadEmojiPng: NonNullable<RenderPdfOptions['loadEmojiPng']>,
): PdfEmojiFonts {
    const fonts = new Map<string, PDFFont | undefined>();
    const queue = new Set<string>();

    return {
        getFont(emoji) {
            if (!fonts.has(emoji)) {
                queue.add(emoji);
            }
            return fonts.get(emoji);
        },
        async loadQueued() {
            const loaded = (
                await awaitedBlockingMap(
                    chunkArray(Array.from(queue), {
                        chunkSize: maxConcurrentLoads,
                    }),
                    async (emojis) => {
                        return await Promise.all(
                            emojis.map(async (emoji) => {
                                return {
                                    emoji,
                                    png: await loadEmojiPng(emoji),
                                };
                            }),
                        );
                    },
                )
            ).flat();
            queue.clear();

            loaded.forEach(({emoji}) => fonts.set(emoji, undefined));

            const glyphs = loaded.filter((entry): entry is EmojiGlyph => !!entry.png);

            await awaitedForEach(
                chunkArray(glyphs, {
                    chunkSize: maxGlyphsPerFont,
                }),
                async (fontGlyphs) => {
                    const font = await createEmojiFont(pdfDoc, fontGlyphs);
                    fontGlyphs.forEach(({emoji}) => fonts.set(emoji, font));
                },
            );
        },
    };
}

/**
 * Pdf-lib has no Type 3 font support and `PDFFont` only accepts pdf-lib's own embedders, so this
 * replaces the methods of a standard font that pdf-lib already registered. Pdf-lib then draws,
 * measures, and embeds it like any other font.
 */
async function createEmojiFont(
    pdfDoc: PDFDocument,
    glyphs: ReadonlyArray<Readonly<EmojiGlyph>>,
): Promise<PDFFont> {
    const {PDFHexString, StandardFonts, toHexStringOfMinLength} = await import('@cantoo/pdf-lib');
    const font = pdfDoc.embedStandardFont(StandardFonts.Helvetica);
    const codes = new Map(
        glyphs.map(({emoji}, code) => {
            return [
                emoji,
                code,
            ];
        }),
    );
    const usedCodes = new Set<number>();

    return Object.assign(font, {
        name: 'Emoji',
        encodeText(text: string) {
            return PDFHexString.of(
                splitIntoCharacters(text)
                    .map((emoji) => {
                        const code = assertWrap.isDefined(codes.get(emoji));
                        usedCodes.add(code);
                        return toHexStringOfMinLength(code, 2);
                    })
                    .join(''),
            );
        },
        glyphCountOfText(text: string) {
            return splitIntoCharacters(text).length;
        },
        widthOfTextAtSize(text: string, size: number) {
            return splitIntoCharacters(text).length * size;
        },
        async embed() {
            if (usedCodes.size) {
                await embedEmojiFont(
                    font,
                    Array.from(usedCodes, (code) => {
                        return {
                            code,
                            ...assertWrap.isDefined(glyphs[code]),
                        };
                    }),
                );
            }
        },
    } satisfies Partial<PDFFont>);
}

async function embedEmojiFont(
    font: PDFFont,
    glyphs: ReadonlyArray<Readonly<EmojiGlyph & {code: number}>>,
) {
    const {PngEmbedder} = await import('@cantoo/pdf-lib');
    const {context} = font.doc;

    const embeddedGlyphs = await awaitedBlockingMap(glyphs, async ({code, png}) => {
        const image = await PngEmbedder.for(png);
        const scale = glyphSize / Math.max(image.width, image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        const x = (glyphSize - width) / 2;
        const y = (glyphSize - height) / 2 - glyphDescent;

        return {
            code,
            name: `e${code}`,
            imageRef: await image.embedIntoContext(context),
            drawingRef: context.register(
                context.flateStream(
                    `${glyphSize} 0 d0 q ${width} 0 0 ${height} ${x} ${y} cm /e${code} Do Q`,
                ),
            ),
        };
    });

    const firstCode = Math.min(...glyphs.map(({code}) => code));
    const lastCode = Math.max(...glyphs.map(({code}) => code));

    context.assign(
        font.ref,
        context.obj({
            Type: 'Font',
            Subtype: 'Type3',
            FontBBox: [
                0,
                -glyphDescent,
                glyphSize,
                glyphSize - glyphDescent,
            ],
            FontMatrix: [
                1 / glyphSize,
                0,
                0,
                1 / glyphSize,
                0,
                0,
            ],
            FirstChar: firstCode,
            LastChar: lastCode,
            Widths: createArray(lastCode - firstCode + 1, () => glyphSize),
            Encoding: {
                Type: 'Encoding',
                Differences: embeddedGlyphs.flatMap(({code, name}) => {
                    return [
                        code,
                        name,
                    ];
                }),
            },
            CharProcs: arrayToObject(embeddedGlyphs, ({name, drawingRef}) => {
                return {
                    key: name,
                    value: drawingRef,
                };
            }),
            Resources: {
                XObject: arrayToObject(embeddedGlyphs, ({name, imageRef}) => {
                    return {
                        key: name,
                        value: imageRef,
                    };
                }),
            },
            ToUnicode: context.register(context.flateStream(await createToUnicodeCmap(glyphs))),
        }),
    );
}

/** Creates the mapping that PDF viewers use to copy and search text. */
async function createToUnicodeCmap(glyphs: ReadonlyArray<Readonly<{code: number; emoji: string}>>) {
    const {toHexStringOfMinLength, utf16Encode} = await import('@cantoo/pdf-lib');

    return [
        '/CIDInit /ProcSet findresource begin',
        '12 dict begin',
        'begincmap',
        '/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def',
        '/CMapName /Adobe-Identity-UCS def',
        '/CMapType 2 def',
        '1 begincodespacerange',
        '<00> <FF>',
        'endcodespacerange',
        ...chunkArray(glyphs, {
            chunkSize: maxEntriesPerCmapBlock,
        }).flatMap((entries) => {
            return [
                `${entries.length} beginbfchar`,
                ...entries.map(({code, emoji}) => {
                    const utf16 = Array.from(utf16Encode(emoji, false), (codeUnit) => {
                        return toHexStringOfMinLength(codeUnit, 4);
                    }).join('');
                    return `<${toHexStringOfMinLength(code, 2)}> <${utf16}>`;
                }),
                'endbfchar',
            ];
        }),
        'endcmap',
        'CMapName currentdict /CMap defineresource pop',
        'end',
        'end',
    ].join('\n');
}
