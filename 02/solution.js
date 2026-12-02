import { load, chars, sumArray } from '../helpers.js';

const { test, data } = load(import.meta.dirname);

const formatInput = (input) => chars(input);

const pattern = 'roygbv'.split('');

const getDistance = (goal, currentPos) => {
    if (goal === currentPos) return (pattern.length);
    const goalIndex = pattern.indexOf(goal);
    const posIndex = pattern.indexOf(currentPos);
    const diff = goalIndex - posIndex;
    return diff > 0 ? diff : pattern.length + diff;
}

// rather than doing any checks as we go, let's just make a handy list of the best options 
const rankGoals = (pos) => pattern
    .map(g => ({ pos: g, score: getDistance(g, pos) }))
    .toSorted((a, b) => b.score - a.score)
    .map(({ pos }) => pos);

const ranked = pattern.reduce((obj, pos) => ({ ...obj, [pos]: rankGoals(pos) }), {});

const solvePartOne = (input) => {
    let pos = 'r';
    const program = formatInput(input);

    const moves = program.map((goal) => {
        const dist = getDistance(goal, pos);
        pos = goal;
        return dist;
    });
    return sumArray(moves);
}

const solvePartTwo = (input) => {
    let pos = 'r';
    let program = formatInput(input);
    let travelled = 0;
    
    // let's step through the program, picking the best option and removing it each time
    while (program.length) {
        const best = ranked[pos].filter(g => program.includes(g))[0];
        program = program.toSpliced(program.indexOf(best), 1);
        travelled += getDistance(best, pos);
        pos = best;
    }
    return travelled;
}

// console.log(solvePartOne(test));
// console.log(solvePartOne(data));

console.log(solvePartTwo('rybryb'));
console.log(solvePartTwo('vrvbvg'));
console.log(solvePartTwo('groovyyoyo'));
console.log(solvePartTwo('roygbvroygbvroygbv'));
console.log(solvePartTwo(data));
