const cloneMap = (grid) => grid.map(row => row.map(char => char));

const getEmptyMap = (grid, emptyCellContent = null) => grid.map(row => row.map(_ => emptyCellContent));

const atBase = (grid) => (x, y) => grid[y] && grid[y][x];

const forEachOnGrid = (grid, callback) => grid
    .flatMap((row, y) => row.map((el, x) => ({ x, y, el })))
    .forEach(({ x, y, el }) => { callback(x, y, el) })

const mapGrid = (grid, callback) => grid
    .map((row, y) => row.map((el, x) => (callback(x, y, el))))

const flatMapGrid = (grid, callback) => grid
    .flatMap((row, y) => row.map((el, x) => ({ x, y, el })))
    .map(({ x, y, el }) => callback(x, y, el));



const renderGrid = (grid) => grid.map(row => row.map(el => el === null || el === false ? '.' : el).join('')).join('\n');

export { cloneMap, getEmptyMap, atBase, forEachOnGrid, mapGrid, flatMapGrid, renderGrid };