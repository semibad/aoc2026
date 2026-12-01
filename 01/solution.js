import { load, numbers } from '../helpers.js';

const { test, data } = load(import.meta.dirname);

const formatInput = (input) => numbers(input);

const solve = (input, topThree = true) => {
    const counted = formatInput(input)
        .reduce((out, num) => ({ ...out, [num]: out[num] ? out[num]+1 : 1 }), {});
    const itemsToMultiply = Object.entries(counted)
        .sort((a, b) => topThree ? b[1] - a[1] : a[1] - b[1])
        .slice(0, 3);
    const solution = itemsToMultiply.reduce((out, curr) => !out ? Number(curr[0]) : out * Number(curr[0]), 0);
    return solution;
}

console.log(solve(test, true));
console.log(solve(data, true));

console.log(solve(test, false));
console.log(solve(data, false));
