const cloneMap = (grid) => grid.map(row => row.map(char => char));

const getEmptyMap = (grid, emptyCellContent = null) => grid.map(row => row.map(_ => emptyCellContent));

const makeGrid = (width, height, emptyValue = '.') => Array.from({ length: height }, () => Array(width).fill(emptyValue));

const atBase = (grid) => (x, y) => grid[y] && grid[y][x];

// { x, y } of the first cell matching value (reading row by row), or undefined if not found
const findInGrid = (grid, value) => {
    const y = grid.findIndex(row => row.indexOf(value) !== -1);
    return y === -1 ? undefined : { x: grid[y].indexOf(value), y };
};

const forEachOnGrid = (grid, callback) => grid
    .flatMap((row, y) => row.map((el, x) => ({ x, y, el })))
    .forEach(({ x, y, el }) => { callback(x, y, el) })

const mapGrid = (grid, callback) => grid
    .map((row, y) => row.map((el, x) => (callback(x, y, el))))

const flatMapGrid = (grid, callback) => grid
    .flatMap((row, y) => row.map((el, x) => ({ x, y, el })))
    .map(({ x, y, el }) => callback(x, y, el));



const renderGrid = (grid) => grid.map(row => row.map(el => el === null || el === false ? '.' : el).join('')).join('\n');

export { cloneMap, getEmptyMap, makeGrid, atBase, findInGrid, forEachOnGrid, mapGrid, flatMapGrid, renderGrid };