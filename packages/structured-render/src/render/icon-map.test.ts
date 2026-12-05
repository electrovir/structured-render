import {assert} from '@augment-vir/assert';
import {describe, it} from '@augment-vir/test';
import {LucideCircleExclamationPointIcon, LucideStarIcon} from 'vira';
import {mapIconsByName} from './icon-map.js';

describe(mapIconsByName.name, () => {
    it('keys icons by their names', () => {
        assert.deepEquals(
            mapIconsByName({
                LucideCircleExclamationPointIcon,
                LucideStarIcon,
            }),
            {
                CircleExclamationPoint: LucideCircleExclamationPointIcon,
                Star: LucideStarIcon,
            },
        );
    });
    it('handles an empty object', () => {
        assert.deepEquals(mapIconsByName({}), {});
    });
});
