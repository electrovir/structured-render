import {describe, itCases} from '@augment-vir/test';
import {splitIntoCharacters} from './pdf-emoji.js';

// cspell:word keycap

describe(splitIntoCharacters.name, () => {
    itCases(splitIntoCharacters, [
        {
            it: 'handles empty text',
            input: '',
            expect: [],
        },
        {
            it: 'splits plain text and line breaks',
            input: 'a1\n\u2192',
            expect: [
                'a',
                '1',
                '\n',
                '\u2192',
            ],
        },
        {
            it: 'keeps adjacent flags separate',
            input: '\u{1F1FA}\u{1F1F8}\u{1F1EF}\u{1F1F5}',
            expect: [
                '\u{1F1FA}\u{1F1F8}',
                '\u{1F1EF}\u{1F1F5}',
            ],
        },
        {
            it: 'keeps a tag flag whole',
            input: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}a',
            expect: [
                '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}',
                'a',
            ],
        },
        {
            it: 'keeps ZWJ parts, skin tones, and variation selectors',
            input: '\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}\u{1F600}',
            expect: [
                '\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}',
                '\u{1F600}',
            ],
        },
        {
            it: 'only joins a digit with a keycap',
            input: '12\uFE0F\u20E3',
            expect: [
                '1',
                '2\uFE0F\u20E3',
            ],
        },
    ]);
});
