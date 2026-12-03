import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const arg = process.argv[2];
if (!arg || !/^\d{1,2}$/.test(arg)) {
    console.error('Usage: npm run new <day>   e.g. npm run new 1');
    process.exit(1);
}

const day = arg.padStart(2, '0');
const dir = path.join(__dirname, day);

if (fs.existsSync(dir)) {
    console.error(`${day}/ already exists, not touching it`);
    process.exit(1);
}

const template = `import { load, lines } from '../helpers.js';

const { test, data, tests } = load(import.meta.dirname);

const formatInput = (input) => lines(input);

export const solvePartOne = (input) => {
    const parsed = formatInput(input);
    return parsed;
}

// export const solvePartTwo = (input) => {
//     const parsed = formatInput(input);
//     return parsed;
// }

// only runs with \`npm run go\`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    // console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    // console.log(solvePartTwo(data));
}
`;

const testTemplate = `import { describe, it, expect } from 'vitest';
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
`;

fs.mkdirSync(dir);
fs.writeFileSync(path.join(dir, 'solution.js'), template);
fs.writeFileSync(path.join(dir, 'solution.test.js'), testTemplate);
fs.writeFileSync(path.join(dir, 'test.txt'), '');
fs.writeFileSync(path.join(dir, 'data.txt'), '');

console.log(`Created ${day}/ — run with: npm run go ${day}/solution.js, test with: npm test ${day}`);
