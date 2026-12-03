import { flatMapGrid, mapGrid, renderGrid } from '../gridHelpers.js';
import { load, grid } from '../helpers.js';

const { data, test } = load(import.meta.dirname);

export const formatInput = (input) => grid(input);

// some helpers for turning raw grids into useful data
export const getAllPoints = (grid) =>
    flatMapGrid(grid, (x, y, el) => (el === '#' ? { x, y } : null))
    .filter(loc => loc);

export const getAllVerticalPairs = (grid) =>
    getAllPoints(grid)
        .flatMap(({x, y}, _, allPoints) => allPoints
            .map((point) => point.x === x && point.y > y
                ? { origin: { x, y }, match: point }
                : null))
        .filter(pair => pair);

export const getAllSquares = (grid) => getAllVerticalPairs(grid)
    .flatMap(({ origin, match }, _, allPairs) => allPairs
        .map((pair) => 
                origin.y === pair.origin.y && match.y === pair.match.y &&
                // the important word here is 'square' :/
                pair.origin.x - origin.x === match.y - origin.y
                    ? [origin, match, pair.origin, pair.match] : null
        ))
    .filter(square => square);

// squares might be rotational :(
const getDistance = (origin, target) => Math.hypot(target.x - origin.x, target.y - origin.y)

export const getAllRotationalSquares = (grid) => {
    const points = getAllPoints(grid);
    // we still want to get vertical pairs, but they might be at an angle
    const verticalPairs = points.flatMap(origin => points
        .filter(match => match.y > origin.y && match.x <= origin.x)
        .map(match => ({
            origin, match,
            dist: getDistance(origin, match),
            offset: {
                x: match.x - origin.x,
                y: match.y - origin.y,
            }
        }))
    )
    // now we need to check each pair to see if we've got an equal horizontal distance with another pair
    const squares = verticalPairs.flatMap(originPair => verticalPairs
        .filter(matchPair =>
            originPair.dist === matchPair.dist &&
            originPair.origin.x <= matchPair.origin.x &&
            originPair.offset.x === matchPair.offset.x &&
            originPair.offset.y === matchPair.offset.y &&
            getDistance(originPair.origin, matchPair.match) === getDistance(originPair.match, matchPair.origin) &&
            getDistance(originPair.origin, matchPair.origin) === originPair.dist
        )
        .map(matchPair => ([originPair.origin, originPair.match, matchPair.origin, matchPair.match, `${originPair.dist}:${matchPair.dist}`]))
    );

    return squares;
}

// render (helpful for debugging)
export const renderAllSquares = (grid) => {
    const allSquares = getAllRotationalSquares(grid);
    allSquares.forEach((square) => {
        console.log('');
        console.log(renderGrid(mapGrid(grid, (x, y) => square.find(point => point.x === x && point.y === y) ? 'X' : '.')));
    })
}

export const solvePartOne = (input) => getAllSquares(formatInput(input)).length;

export const solvePartTwo = (input) => getAllRotationalSquares(formatInput(input)).length;

if (import.meta.main) {
    // console.log(solvePartOne(data));
    console.log(solvePartTwo(data));
}
