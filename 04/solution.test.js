import { describe, it, expect } from 'vitest';
import { lines, load } from '../helpers.js';
import { getSmallestChunkSize, isChunkSizeValid, stringToChunks } from './solution.js';

const { test } = load(import.meta.dirname);

const [test1, test2, test3] = lines(test);

const testStr = 'roy???gbv';

describe('Split a string into chunks', () => {

    it('splits into single elements', () => {
        const chunks = stringToChunks(testStr);
        expect(chunks).toHaveLength(9);
        expect(chunks[0]).toBe('r');
        expect(chunks[4]).toBe('?');
    })

    it('splits into pairs of characters', () => {
        const chunks = stringToChunks(testStr, 2);
        expect(chunks).toHaveLength(5);
        expect(chunks[0]).toBe('ro');
        expect(chunks[2]).toBe('??');
        expect(chunks[4]).toBe('v');
    })
});

describe('Validates a string by chunk size', () => {

    it('validates against my test string', () => {
        expect(isChunkSizeValid(testStr, 1)).toBe(false);
        expect(isChunkSizeValid(testStr, 3)).toBe(false);
        expect(isChunkSizeValid(testStr, 9)).toBe(true);
    })

    it('validates against a fully illegible string', () => {
        expect(isChunkSizeValid('????', 1)).toBe(true);
        expect(isChunkSizeValid('????', 2)).toBe(true);
        expect(isChunkSizeValid('????', 3)).toBe(true);
    })

    it('validates first provided test', () => {
        expect(isChunkSizeValid(test1, 1)).toBe(false);
        expect(isChunkSizeValid(test1, 2)).toBe(false);
        expect(isChunkSizeValid(test1, 3)).toBe(true);
    })

    it('validates second provided test', () => {
        expect(isChunkSizeValid(test2, 1)).toBe(false);
        expect(isChunkSizeValid(test2, 2)).toBe(true);
    })

    it('validates third provided test', () => {
        expect(isChunkSizeValid(test3, 1)).toBe(false);
        expect(isChunkSizeValid(test3, 2)).toBe(false);
        expect(isChunkSizeValid(test3, 3)).toBe(false);
        expect(isChunkSizeValid(test3, 4)).toBe(false);
        expect(isChunkSizeValid(test3, 5)).toBe(true);
    })

});

describe('Gets smallest chunk size for a given string', () => {

    it('gets expected results for provided strings', () => {
        expect(getSmallestChunkSize(test1)).toBe(3);
        expect(getSmallestChunkSize(test2)).toBe(2);
        expect(getSmallestChunkSize(test3)).toBe(5);
        expect(getSmallestChunkSize('?????r')).toBe(1);
        expect(getSmallestChunkSize('??????????????????')).toBe(1);
        expect(getSmallestChunkSize(testStr)).toBe(9);
    })

});