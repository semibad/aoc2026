import { forEachOnGrid, makeGrid, atBase, renderGrid, findInGrid } from '../gridHelpers.js';
import { load, lines } from '../helpers.js';

const { test, data } = load(import.meta.dirname);

// map the grid pieces bidirectionally
export const getPieces = input => lines(input).reduce((out, line) => {
    const [piece, connectionsStr] = line.split('-');
    const connections = connectionsStr.split(',');
    out[piece] = out[piece] ? [...out[piece], ...connections] : connections;
    connections.forEach(conn => {
        out[conn] = out[conn] ? [...out[conn], piece] : [piece];
    });
    return out;
}, {});

// grid results with additional helpful information (corner / edge IDs etc)
const getPiecesByConnections = (pieces, length) => Object.entries(pieces)
    .filter(([_piece, connections]) => connections.length === length)
    .map(([piece]) => piece)

export const getPiecesWithDetails = input => {
    const pieces = getPieces(input);
    return {
        pieces,
        cornerPieces: getPiecesByConnections(pieces, 2),
        edgePieces: getPiecesByConnections(pieces, 3),
    }
};

// okay let's put together a jigsaw
const getEdgesFromCorners = input => {
    const { pieces, cornerPieces, edgePieces } = getPiecesWithDetails(input);
    const visitedEdgePieces = []; // a bit of basic caching to stop us doing edges we've already got in reverse
    // let's walk from each corner til we meet another one
    const edges = cornerPieces.flatMap(startCorner => {
        const connections = pieces[startCorner];
        const edges = connections.map(firstStep => {
            if (visitedEdgePieces.includes(firstStep)) return null; // if we've been here we've already done this edge
            let edge = [startCorner, firstStep];
            visitedEdgePieces.push(firstStep);
            while (!cornerPieces.includes(edge[edge.length- 1])) { // run until we reach another corner
                const prevStep = edge[edge.length-1];
                const step = pieces[prevStep].find(connection => 
                    !edge.includes(connection) && [...edgePieces, ...cornerPieces].includes(connection)
                );
                visitedEdgePieces.push(step);
                edge = [...edge, step];
            }
            return edge;
        })
        return edges
    }).filter(edge => edge); // not great, but i'm not getting paid for this, what do you want from me
    // we've got our edges but they might be the wrong way round, so let's arrange them
    const topEdge = edges.pop(); // it's got to be one of them, might as well be this one
    const topCorners = [topEdge[0], topEdge[topEdge.length-1]];
    // we can work out the bottom edge now, but it might be the wrong way round – we'll fix that later
    const bottomEdge = edges.find(edge => !topCorners.includes(edge[0]) && !topCorners.includes(edge[edge.length-1]));
    const [leftEdge, rightEdge] = topCorners.map(topCorner => {
        // find the edge that shares this corner with the top, and make sure it's the right way round
        const edge = edges.find(edge => edge.includes(topCorner));
        return edge[0] === topCorner ? edge : edge.toReversed();
    })
    return {
        topEdge, leftEdge, rightEdge,
        bottomEdge: bottomEdge[0] === leftEdge[leftEdge.length-1] ? bottomEdge : bottomEdge.toReversed(), // told you
        width: topEdge.length,
        height: leftEdge.length,
    }
}

const placeOnGrid = input => {
    const pieces = getPieces(input);
    const { topEdge, leftEdge, width, height } = getEdgesFromCorners(input);
    const grid = makeGrid(width, height);
    const at = atBase(grid);
    const filled = [...new Set([...topEdge, ...leftEdge])]
    // let's put the top and left edges in
    grid[0] = topEdge;
    leftEdge.forEach((piece, y) => grid[y][0] = piece);
    // now let's fill the rest
    forEachOnGrid(grid, (x, y, current) => {
        if (filled.includes(current)) return;
        const above = at(x, y-1);
        const left = at(x-1, y);
        const [thisPiece] = Object.entries(pieces).find(([piece, connections]) =>
            connections.includes(`${above}`) && connections.includes(`${left}`) && !filled.includes(piece)
        );
        filled.push(thisPiece);
        grid[y][x] = thisPiece;
    })
    return { grid, middle: grid[Math.floor(height / 2)][Math.floor(width / 2)] };
}

export const solvePartOne = input => placeOnGrid(input);

// export const solvePartTwo = (input, isTest = true) => {
//     const expected = isTest
//         ? [{ x: 11, y:20 }, { x: 10, y:22 }, { x: 12, y:20 }]
//         : [{ x: 47, y:30 }, { x: 29, y:59 }, { x: 56, y:35 }]
//     const {grid} = placeOnGrid(input);
//     const actual = [findInGrid(grid, '1'), findInGrid(grid, '2'), findInGrid(grid, '3')]
//     console.log(expected[0].x - expected[1].x, expected[0].y - expected[1].y);
//     console.log(actual[0].x - actual[1].x, actual[0].y - actual[1].y);
// }

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    // console.log(solvePartTwo(data));
}
