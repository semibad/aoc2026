import fs from 'fs';

const __dirname = import.meta.dirname;

const readIfExists = path => fs.existsSync(path) ? fs.readFileSync(path, 'utf8').trimEnd() : undefined;

const loadFolder = (dir, folder = 'tests') => {
    const path = `${dir}/${folder}`;
    if (!fs.existsSync(path)) return {};
    return Object.fromEntries(fs.readdirSync(path)
        .filter(file => file.endsWith('.txt'))
        .sort()
        .map(file => [file.slice(0, -4), readIfExists(`${path}/${file}`)]));
};

const load = (dir) => ({
    test: readIfExists(`${dir}/test.txt`),
    test2: readIfExists(`${dir}/test2.txt`),
    data: readIfExists(`${dir}/data.txt`),
    tests: loadFolder(dir),
});

// composable splitters: raw string in, structure out
const chars = str => str.split('');
const lines = str => str.split('\n');
const numbers = str => lines(str).map(num => Number(num));
const blocks = str => str.split('\n\n');
const grid = str => lines(str).map(row => row.split(''));

// OLD-STYLE HELPERS
// basic read of file from given day number
const readData = (day, file = 'data') => fs.readFileSync(`${__dirname}/${day}/${file}.txt`, 'utf8');

const singleLineSplit = (day, file) => readData(day, file).split(',');

// split by line, strings
const toStrings = (day, file) => readData(day, file).split("\n");

// split by line, converted to numbers, empty line returns undefined
const toNumbers = (day, file) => toStrings(day, file).map(curr => curr === '' ? undefined : Number(curr)) || [];

// split into multidimensional grid
const toMultidimensional = (day, file) => toStrings(day, file).map(row => row.split(''));

// split into multidimensional grid, converted to numbers
const toMultidimensionalNumeric = (day, file) => toMultidimensional(day, file).map(row => row.map(curr => Number(curr)));

// split into blocks (double returns) then lines, strings
const toBlocks = (day, file) => readData(day, file)
    .split("\n\n")
    .map(block => block.split("\n"));

// split into blocks (double returns) then lines, arrays
const toMultidimensionalBlocks = (day, file) => readData(day, file)
.split("\n\n")
.map(block => block.split("\n").map(row => row.split('')));

// just a single line, to array of numbers
const singleLineToNumbers = (day, file) => readData(day, file).split('').map(char => Number(char));

// save a list of numbers
const saveNumbers = (arr, day, filename = 'saved') => {
    const contents = arr.join('\n');
    fs.writeFileSync(`${__dirname}/${day}/${filename}.txt`, contents);
}

// save a multiline string
const saveString = (input, day, filename = 'render') => {
    fs.writeFileSync(`${__dirname}/${day}/${filename}.txt`, input);
}

// deep clone a data structure
const deepClone = data => JSON.parse(JSON.stringify(data));

// hash a string (borrowed from https://stackoverflow.com/a/52171480)
const hash = (str, seed = 0) => {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for(let i = 0, ch; i < str.length; i++) {
        ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1  = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
    h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2  = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
    h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
};

// sort helpers
const sortAscending = arr => arr.sort((a, b) => a - b);

// array helpers
const sumArray = arr => arr.reduce((out, curr) => out + curr, 0);
const multArray = arr => arr.reduce((out, curr) => out * curr, 1);

export {
    load, loadFolder, chars, lines, numbers, blocks, grid,
    readData, singleLineSplit, toStrings, toNumbers, toMultidimensional, toMultidimensionalNumeric, 
    toBlocks, toMultidimensionalBlocks, singleLineToNumbers, saveNumbers, saveString, deepClone, hash,
    sortAscending, sumArray, multArray
};