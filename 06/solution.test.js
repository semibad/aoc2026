import { load } from '../helpers.js';
import { getPieces } from './solution.js';

const { test, data } = load(import.meta.dirname);

describe('getPieces (map all the pieces and their connections)', () => {

    describe('works against test input (3x3 grid)', () => {
    
        const testPieces = getPieces(test);

        it('has four corners', () => {
            expect(Object.values(testPieces).filter(piece => piece.length === 2)).toHaveLength(4);
        });

        it('has four edges', () => {
            expect(Object.values(testPieces).filter(piece => piece.length === 3)).toHaveLength(4);
        });

        it('has a single interior piece', () => {
            expect(Object.values(testPieces).filter(piece => piece.length === 4)).toHaveLength(1);
        });

    });

    describe('works against full input', () => {
    
        const dataPieces = getPieces(data);

        it('has four corners', () => {
            expect(Object.values(dataPieces).filter(piece => piece.length === 2)).toHaveLength(4);
        });

    });

});

// multiple examples: drop files into tests/ and they appear as tests[filename]
// describe('part two', () => {
//     it.each([
//         ['example1', 0],
//         ['example2', 0],
//     ])('solves %s', (name, expected) => expect(solvePartTwo(tests[name])).toBe(expected));
// });
