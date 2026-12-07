import { load } from '../helpers.js';
import { solvePartOne } from './solution.js';

const { test, data, tests } = load(import.meta.dirname);

describe('part one', () => {
    it('solves the example', () => expect(solvePartOne(test)).toBe(undefined));
    // it('solves the input', () => expect(solvePartOne(data)).toBe(undefined));
});

// multiple examples: drop files into tests/ and they appear as tests[filename]
// describe('part two', () => {
//     it.each([
//         ['example1', 0],
//         ['example2', 0],
//     ])('solves %s', (name, expected) => expect(solvePartTwo(tests[name])).toBe(expected));
// });
