import { load, sumArray } from '../helpers.js';

const { test, data } = load(import.meta.dirname);

// operators
export const append =      (num) =>    (input) => input ? Number(`${input}${num}`) : num;
export const multiply =    (num) =>    (input) => input * num;
export const divide =      (num) =>    (input) => Math.floor(input / num);
export const replace =     (a, b) =>   (input) => Number(`${input}`.replaceAll(a, b));
export const oct =                     (input) => Number(input.toString(8));
export const bksp =                    (input) => Number(`${input}`.slice(0, -1)) || 0;

// assign ops to different buttons (with partial application where necessary)
export const buttonToOp = (str) => {
    const clean = str.slice(1, -1);
    // bksp and oct are obvious, let's assign those first
    if (clean === 'bksp') return bksp;
    if (clean === 'oct') return oct;
    // replace needs special treatment
    if (clean.split('->').length === 2) {
        const [a, b] = clean.split('->');
        return replace(Number(a), Number(b));
    }
    // the others are pretty straightforward
    if (clean[0] === '*') return multiply(Number(clean.slice(-1)));
    if (clean[0] === '/') return divide(Number(clean.slice(-1)));
    // guess this is just an append op then
    return append(Number(clean));
}

export const getButtons = (input) => input.split(' ').map(buttonToOp);

// given a set of buttons and all the previous results, return an updated list of results after another button press
const pressAllTheButtons = (buttons, output = [0]) => {
    return [...new Set([...output, ...buttons.flatMap(op => output.map(input => {
        // part two safety check
        const result = op(input);
        return `${result}`.length < 5 ? result : input;
    }))])];
}

// part one
export const solvePartOne = (input) => {
    const buttons = getButtons(input);
    // was planning to refactor but this makes it obvious what's happening here :D
    const zeroToOnePresses = pressAllTheButtons(buttons);
    const zeroToTwoPresses = pressAllTheButtons(buttons, zeroToOnePresses);
    const zeroToThreePresses = pressAllTheButtons(buttons, zeroToTwoPresses);
    return sumArray(zeroToThreePresses);
}

// part two
export const solvePartTwo = (input) => {
    const buttons = getButtons(input);
    let results = [0];
    while (true) { // nasty but here we are
        const newResults = pressAllTheButtons(buttons, results);
        // if we've run through the button presses and nothing's changed, we are done!
        if (results.length === newResults.length) return sumArray(newResults);
        results = newResults;
    }
}

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    console.log(solvePartOne(data));

    console.log(solvePartTwo(test));
    console.log(solvePartTwo(data));
}