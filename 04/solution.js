import { load, lines, sumArray } from '../helpers.js';

const { test, test2, data } = load(import.meta.dirname);

const allowedChars = 'roygbv'.split('');

export const stringToChunks = (str, size = 1) => str.split('').reduce((out, _, i, arr) => (
    (i % size === 0) ? [...out, arr.slice(i, i + size).join('')] : out
), []);

export const isChunkSizeValid = (str, size) => {
    if (!size || size > str) throw new Error('Bad chunk size.');
    const chunks = stringToChunks(str, size);
    // validate against each 'position' in the chunks, making sure they can overlap happily
    return chunks[0].split('').every((_, i) => {
        const chars = chunks.map(chunk => chunk[i]);
        return [...new Set(chars.filter(char => allowedChars.includes(char)))].length <= 1;
    })
}

export const getSmallestChunkSize = str => {
    for (var i = 1; i <= str.length; i++) {
        if (isChunkSizeValid(str, i)) return i;
    }
    throw new Error(`${str} unsolved :(`)
}

export const solvePartOne = (input) => sumArray(lines(input).map(getSmallestChunkSize));
export const solvePartTwo = (input) => getSmallestChunkSize(lines(input).join(''));

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    console.log(solvePartOne(data));

    console.log(solvePartTwo(test2));
    console.log(solvePartTwo(data));
}
