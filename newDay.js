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

const { test, data } = load(import.meta.dirname);

const formatInput = (input) => lines(input);

const solvePartOne = (input) => {
    const parsed = formatInput(input);
    return parsed;
}

// const solvePartTwo = (input) => {
//     const parsed = formatInput(input);
//     return parsed;
// }

console.log(solvePartOne(test));
// console.log(solvePartOne(data));

// console.log(solvePartTwo(test));
// console.log(solvePartTwo(data));
`;

fs.mkdirSync(dir);
fs.writeFileSync(path.join(dir, 'solution.js'), template);
fs.writeFileSync(path.join(dir, 'test.txt'), '');
fs.writeFileSync(path.join(dir, 'data.txt'), '');

console.log(`Created ${day}/ — run with: npm run go ${day}/solution.js`);
