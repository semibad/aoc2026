import { load, grid as toGrid, sumArray } from '../helpers.js';
import { mapGrid, renderGrid, atBase, flatMapGrid } from '../gridHelpers.js';

const { test, test2, data } = load(import.meta.dirname);

const SPACE = ' ';
const BLOCKER = '×';

const boxChars = {
    'F': '┏',
    '7': '┓',
    'L': '┗',
    'J': '┛',
    '|': '┃',
    '-': '━',
    '#': BLOCKER,
    '.': SPACE,
}

const NON_PRINTING = [SPACE, BLOCKER];
const PIPES = Object.values(boxChars).filter(char => !NON_PRINTING.includes(char));
const PIPES_BY_JOINS = {
    br: '┏',
    bl: '┓',
    tr: '┗',
    tl: '┛',
    tb: '┃',
    lr: '━',
}

const countFilledSpots = grid => grid.flatMap(spot => spot).filter(spot => !NON_PRINTING.includes(spot)).length;

const fillSpotIfPossible = (spot, grid, x, y) => {
    if (spot !== SPACE) return spot; // if this isn't a fillable space, there's nothing to be done
    const at = atBase(grid);
    // fetch the surrounding spots
    const [l, r, t, b] = [at(x-1, y),at(x+1, y), at(x, y-1),at(x, y+1)].map(spot => spot === undefined ? BLOCKER : spot);
    const linkable = (withSpaces = true) => ({
        t: [...(withSpaces ? [SPACE] : []), '┃', '┏', '┓'].includes(t),
        b: [...(withSpaces ? [SPACE] : []), '┃', '┗', '┛'].includes(b),
        l: [...(withSpaces ? [SPACE] : []), '━', '┏', '┗'].includes(l),
        r: [...(withSpaces ? [SPACE] : []), '━', '┓', '┛'].includes(r),
    })
    // if two sides are linkable, or two sides are pipe endings (so _must_ be linked to), we can place a new pipe
    const linkablePipes = Object.entries(linkable(false)).filter(([_key, value]) => value).map(([key]) => key);
    if (linkablePipes.length === 2) return PIPES_BY_JOINS[linkablePipes.join('')];
    const linkableSides = Object.entries(linkable()).filter(([_key, value]) => value).map(([key]) => key);
    if (linkableSides.length === 2) return PIPES_BY_JOINS[linkableSides.join('')];
    // nothing to do here
    return spot;
}

// fill a start grid (part one)
const redrawInputGrid = grid => mapGrid(grid, (x, y, spot) => spot = boxChars[spot] || spot);
const fillGrid = input => {
    let grid = toGrid(input);
    // redraw the grid with nicer characters
    grid = redrawInputGrid(grid);
    // LOOP - assess all the spots we might be able to fill
    let filledSpots = countFilledSpots(grid), prevFilledSpots = 0;
    while(filledSpots > prevFilledSpots) {
        grid = mapGrid(grid, (x, y, spot) => fillSpotIfPossible(spot, grid, x, y));
        prevFilledSpots = filledSpots;
        filledSpots = countFilledSpots(grid);
    }
    // calculate the cost of everything to print and return a solution (plus the rendered grid)
    return grid;
}

// costing a completed grid
const pipeCosts = { '┃': 2, '━': 3, '┏': 5, '┓': 7, '┗': 11, '┛': 13 };
const costGrid = grid => sumArray(flatMapGrid(grid, (x, y, spot) => (pipeCosts[spot] || 0) * (1 + y + (x * 1000))));

export const solvePartOne = input => costGrid(fillGrid(input));

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    console.log(solvePartOne(test2));
    console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    // console.log(solvePartTwo(data));
}
