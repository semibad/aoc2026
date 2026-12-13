import { load, grid as toGrid, sumArray } from '../helpers.js';
import { mapGrid, renderGrid, atBase, flatMapGrid, findInGrid, cloneMap } from '../gridHelpers.js';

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
const PIPES_BY_JOINS = {
    br: '┏',
    bl: '┓',
    tr: '┗',
    tl: '┛',
    tb: '┃',
    lr: '━',
    // hacky but who cares
    rb: '┏',
    lb: '┓',
    rt: '┗',
    lt: '┛',
    bt: '┃',
    rl: '━',
}

const countFilledSpots = grid => grid.flatMap(spot => spot).filter(spot => !NON_PRINTING.includes(spot)).length;

const getSurroundingSpots = (grid, x, y) => {
    const at = atBase(grid);
    const [l, r, t, b] = [at(x-1, y),at(x+1, y), at(x, y-1),at(x, y+1)].map(spot => spot === undefined ? BLOCKER : spot)
    const linkable = (withSpaces = true) => ({
        t: [...(withSpaces ? [SPACE] : []), '┃', '┏', '┓'].includes(t),
        b: [...(withSpaces ? [SPACE] : []), '┃', '┗', '┛'].includes(b),
        l: [...(withSpaces ? [SPACE] : []), '━', '┏', '┗'].includes(l),
        r: [...(withSpaces ? [SPACE] : []), '━', '┓', '┛'].includes(r),
    })
    const linkablePipes = Object.entries(linkable(false)).filter(([_key, value]) => value).map(([key]) => key);
    const linkableSides = Object.entries(linkable()).filter(([_key, value]) => value).map(([key]) => key);
    const linkableSpaces = linkableSides.filter(side => !linkablePipes.includes(side))
    return {
        spots: { l, r, t, b },
        linkablePipes,
        linkableSpaces,
        linkableSides
    }
}

const fillSpotIfPossible = (spot, grid, x, y) => {
    if (spot !== SPACE) return spot; // if this isn't a fillable space, there's nothing to be done
    const { linkablePipes, linkableSides } = getSurroundingSpots(grid, x, y);
    // if two sides are linkable, or two sides are pipe endings (so _must_ be linked to), we can place a new pipe
    if (linkablePipes.length === 2) return PIPES_BY_JOINS[linkablePipes.join('')];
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

// try grid pieces until we find the finished one
const getNextGrids = (grid, x, y) => {
    const { linkablePipes, linkableSpaces, linkableSides } = getSurroundingSpots(grid, x, y);
    if (linkableSides.length < 2) return [];
    // if (linkablePipes.length === 2) return PIPES_BY_JOINS[linkablePipes.join('')];
    // if we have 2 linkable pipes, we're done
    console.log(x, y, linkableSides);
    const options = (linkablePipes.length === 2
        ? [linkablePipes.join('')]
    // if we have 1 linkable pipe, we have to use that
        : linkablePipes.length === 1
            ? linkableSpaces.map(dir => `${dir}${linkablePipes[0]}`)
    // otherwise just try everything with everyting else
            : linkableSpaces.reduce((out, a) => (
              [...out, ...linkableSpaces.reduce((sub, b) => (
                [...sub, ...(a !== b && !out.includes(`${b}${a}`) ? [`${a}${b}`] : [])]
              ), [])]  
            ), [])
        ).map(str => PIPES_BY_JOINS[str]);
    return options.map(opt => {
        const cloned = cloneMap(grid);
        cloned[y][x] = opt;
        return cloned;
    })
}

const completeGrid = input => {
    let gridQueue = [fillGrid(input)];
    let gridCache = gridQueue.map(grid => flatMapGrid(grid, (x, y, spot) => spot).join(''));
    let solvedGrids = [];
    while (gridQueue.length) {
        console.log(`Running through queue, ${gridQueue.length} remaining`);
        const grid = gridQueue.shift();
        const nextSpace = findInGrid(grid, SPACE);
        if (!nextSpace) {
            solvedGrids.push(grid); // we've got one
            console.log('solved!')
            continue;
        }
        const nextGrids = getNextGrids(grid, nextSpace.x, nextSpace.y);
        nextGrids.forEach(grid => {
            const gridString = flatMapGrid(grid, (x, y, spot) => spot).join('');
            if (gridCache.includes(gridString)) {
                console.log('cached!');
                return;
            };
            gridCache.push(gridString);
            gridQueue.push(grid);
        })
        // work out the possible options for this space
        // add those grids to the queue (or nothing if this is a dead end)
    }
    solvedGrids.forEach(grid => console.log(renderGrid(grid)))
    return solvedGrids.length;
}

// costing a completed grid
const pipeCosts = { '┃': 2, '━': 3, '┏': 5, '┓': 7, '┗': 11, '┛': 13 };
const costGrid = grid => sumArray(flatMapGrid(grid, (x, y, spot) => (pipeCosts[spot] || 0) * (1 + y + (x * 1000))));

export const solvePartOne = input => costGrid(fillGrid(input));
export const solvePartTwo = input => completeGrid(input);

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    // console.log(solvePartOne(test));
    // console.log(solvePartOne(test2));
    // console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    // console.log(solvePartTwo(test2));
    console.log(solvePartTwo(data));
}
