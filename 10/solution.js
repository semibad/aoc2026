import { load, grid, blocks } from '../helpers.js';
import { mapGrid, renderGrid } from '../gridHelpers.js';

const { test, data, tests } = load(import.meta.dirname);

const BOT = '☺';
const WALL = '█'
const SPACE = ' ';
const HOME = '⛫'

const charMap = {
    '#': WALL,
    '@': BOT,
    '.': SPACE,
    'S': HOME
}

const formatMaps = input => blocks(input).map(block => mapGrid(grid(block), (x, y, spot) => charMap[spot]));

const renderMaps = input => formatMaps(input).forEach(grid => console.log(renderGrid(grid)));

export const solvePartOne = (input) => {
    const parsed = formatMaps(input);
    return parsed;
}

// export const solvePartTwo = (input) => {
//     const parsed = formatInput(input);
//     return parsed;
// }

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    renderMaps(test);
    console.log(solvePartOne(test));
    console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    // console.log(solvePartTwo(data));
}
