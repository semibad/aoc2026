import { load, lines } from '../helpers.js';

const { test, data } = load(import.meta.dirname);

const formatInput = (input) => lines(input).map(line => {
    const [rawInst, rawCond] = line.split(' if acc ');
    // sort instruction
    const trimInst = rawInst.replaceAll('acc', '').replaceAll(' ', '').slice(1);
    const [inst, value] = trimInst[0] === '+'
        ? ['+', Number(trimInst.slice(1))]
        : ['-', Number(trimInst.slice(0, -1))];
    // sort out conditional
    let op, condValue;
    if (rawCond) {
        [op, condValue] = rawCond.split(' ');
    }
    const condition = op ? { op, value: Number(condValue) } : null;
    return { inst, value, condition }
});

const accumulator = (instructions, init) => instructions.reduce((acc, { inst, value, condition}) => {
    if (condition) {
        if (condition.op === '<' && acc >= condition.value) return acc;
        if (condition.op === '>' && acc <= condition.value) return acc;
    }
    return inst === '+'
        ? acc + value
        : value - acc
}, init);

export const solvePartOne = (input, init) => accumulator(formatInput(input), init);

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test, 2026));
    console.log(solvePartOne(data, 2026));

    // console.log(solvePartTwo(test, 2026));
    // console.log(solvePartTwo(data, 2026));
}
