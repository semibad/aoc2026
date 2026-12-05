import { load } from '../helpers.js';
import { append, multiply, divide, replace, oct, bksp, buttonToOp, getButtons } from './solution.js';

const { test: testData } = load(import.meta.dirname);

describe('Day 5', () => {

    describe('Operators', () => {
    
        test('append', () => {
            expect(append(5)(0)).toEqual(5);
            expect(append(5)(5)).toEqual(55);
        });

        test('multiply', () => {
            expect(multiply(5)(0)).toEqual(0);
            expect(multiply(5)(5)).toEqual(25);
        })

        test('divide', () => {
            expect(divide(5)(0)).toEqual(0);
            expect(divide(5)(5)).toEqual(1);
            expect(divide(2)(17)).toEqual(8);
        })

        test('replace', () => {
            expect(replace(5, 9)(0)).toEqual(0);
            expect(replace(5, 9)(5)).toEqual(9);
            expect(replace(5, 9)(51234567895)).toEqual(91234967899);
        })

        test('oct', () => {
            expect(oct(0)).toEqual(0);
            expect(oct(123)).toEqual(173);
            expect(oct(173)).toEqual(255);
        })

        test('bksp', () => {
            expect(bksp(0)).toEqual(0);
            expect(bksp(5)).toEqual(0);
            expect(bksp(50)).toEqual(5);
            expect(bksp(12345)).toEqual(1234);
        })

    });

    describe('Button parsing / assignment', () => {
    
        test('append', () => {
            expect(buttonToOp('[5]')(5)).toEqual(55);
        });

        test('multiply', () => {
            expect(buttonToOp('[*3]')(10)).toEqual(30);
        })

        test('divide', () => {
            expect(buttonToOp('[/3]')(10)).toEqual(3);
        })

        test('replace', () => {
            expect(buttonToOp('[1->3]')(111)).toEqual(333);
        })

        test('oct', () => {
            expect(buttonToOp('[oct]')).toEqual(oct);
        })

        test('bksp', () => {
            expect(buttonToOp('[bksp]')).toEqual(bksp);
        })

    });

    test('getButtons', () => {
        expect(getButtons(testData)).toHaveLength(6);
    })

});
