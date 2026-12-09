import { load, lines } from '../helpers.js';

const { test, data, tests } = load(import.meta.dirname);

const formatInput = input => lines(input).map((str, i) => i ? Number(str.split(': ')[1]) : str.split(': ')[1]);

const passwordBuilder = (input, offset) => {
    const [seed, passwordStart, passwordLength] = formatInput(input);
    let n = 1, bigString = seed, password = null;
    const offsetPasswordStart = offset + passwordStart;
    while (!password) {
        if (n % 100 === 0) console.log(bigString.length);
        bigString = `${bigString}${bigString.slice(n-1, n-1+n).split('').toReversed().join('')}`;
        if (bigString.length >= offsetPasswordStart-1 + passwordLength) {
            password = bigString.slice(offsetPasswordStart-1, offsetPasswordStart-1+passwordLength)
        }
        n++;
    }
    return password;
}

export const solvePartOne = input => passwordBuilder(input);
export const solvePartTwo = input => passwordBuilder(input, 100000000000000);

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    console.log(solvePartOne(data));

    // console.log(solvePartTwo(test));
    console.log(solvePartTwo(data));
}
