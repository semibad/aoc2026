import { load, lines } from '../helpers.js';

const { test, data, tests } = load(import.meta.dirname);

const formatInput = (input) => lines(input);

export const solvePartOne = (input) => {
    const parsed = formatInput(input);
    return parsed;
}

// export const solvePartTwo = (input) => {
//     const parsed = formatInput(input);
//     return parsed;
// }

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    // console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    // console.log(solvePartTwo(data));
}
