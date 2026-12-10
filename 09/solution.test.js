import { load } from '../helpers.js';
import { solvePartOne } from './solution.js';

const { test, test2, data } = load(import.meta.dirname);

describe('part one', () => {
    it('solves the provided inputs correctly', () => {
        expect(solvePartOne(test)).toBe(290521);
        expect(solvePartOne(test2)).toBe(1853455);
        expect(solvePartOne(data)).toBe(7975420938);
    });
});

// multiple examples: drop files into tests/ and they appear as tests[filename]
// describe('part two', () => {
//     it.each([
//         ['example1', 0],
//         ['example2', 0],
//     ])('solves %s', (name, expected) => expect(solvePartTwo(tests[name])).toBe(expected));
// });
