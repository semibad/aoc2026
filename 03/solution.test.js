import { describe, it, expect } from 'vitest';
import { loadFolder } from '../helpers.js';
import { formatInput, getAllRotationalSquares, getAllSquares } from './solution.js';

const {
    oneSquare1, oneSquare2, oneSquare3,
    twoSquare1, twoSquare2,
    fiveSquare, thirtySquare,
} = loadFolder(import.meta.dirname, 'testData/partOne');

const {
    oneRotSq1, oneRotSq2, oneRotSq3, oneRotSq4,
    sixRotSq1, sixRotSq2,
    fiveRotSq, rotSolid
} = loadFolder(import.meta.dirname, 'testData/partTwo');

describe('getAllSquares (part one)', () => {
    
    it('returns expected results for test data', () => {
        // single square
        expect(getAllSquares(formatInput(oneSquare1))).toHaveLength(1);
        expect(getAllSquares(formatInput(oneSquare2))).toHaveLength(1);
        expect(getAllSquares(formatInput(oneSquare3))).toHaveLength(1);
        // two squares
        expect(getAllSquares(formatInput(twoSquare1))).toHaveLength(2);
        expect(getAllSquares(formatInput(twoSquare2))).toHaveLength(2);
        // more
        expect(getAllSquares(formatInput(fiveSquare))).toHaveLength(5);
        expect(getAllSquares(formatInput(thirtySquare))).toHaveLength(30);
    });

});

describe('getAllRotationalSquares (part two)', () => {
    
    it('returns expected results for test data', () => {
        // single rotated square
        expect(getAllRotationalSquares(formatInput(oneRotSq1))).toHaveLength(1);
        expect(getAllRotationalSquares(formatInput(oneRotSq2))).toHaveLength(1);
        expect(getAllRotationalSquares(formatInput(oneRotSq3))).toHaveLength(1);
        expect(getAllRotationalSquares(formatInput(oneRotSq4))).toHaveLength(1);
        // six rotated squares
        expect(getAllRotationalSquares(formatInput(sixRotSq1))).toHaveLength(6);
        expect(getAllRotationalSquares(formatInput(sixRotSq2))).toHaveLength(6);
        // more
        expect(getAllRotationalSquares(formatInput(fiveRotSq))).toHaveLength(5);
        expect(getAllRotationalSquares(formatInput(rotSolid))).toHaveLength(196);
    });

});
