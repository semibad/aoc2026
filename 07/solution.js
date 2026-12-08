import { load, lines } from '../helpers.js';

const { test, data } = load(import.meta.dirname);

const parseInstruction = raw => {
    if (raw.includes('is between')) {
        const [loc, rawBetween] = raw.split(' is between ');
        const between = rawBetween.split(' and ');
        return { loc, between, kind: 'between' };
    }
    if (raw.includes('is at')) {
        const [loc, rawCoords] = raw.split(' is at ');
        const coords = rawCoords.split(',').map(coord => Number(coord));
        return { loc, coords, kind: 'at' };
    }
    const [loc, rawFrom] = raw.split(' is ');
    const [rawOffset, guideLoc] = rawFrom.split(' from ');
    const offset = rawOffset.split(',').map(off => Number(off.replace('+', '')))
    return { loc, guideLoc, offset, kind: 'from' };
} 

const getInstructions = input => lines(input).map(parseInstruction);

const plotLocations = (input, target = 'SHOVEL') => {
    const instructions = getInstructions(input);
    const atInstructions = instructions.filter(inst => inst.kind === 'at');
    let toPlot = instructions.filter(inst => inst.kind !== 'at');
    // let's start by plotting all the 'at' ones
    const plot = {};
    atInstructions.forEach(inst => {
        const [x, y] = inst.coords;
        plot[inst.loc] = { x, y };
    })
    // okay let's see how we go adding the rest
    while (!plot[target]) {
        toPlot = toPlot.filter(inst => {
            // can we plot this yet?
            if (inst.kind === 'from') { // this is a 'from' instruction || !plot[inst.loc]
                if (!plot[inst.guideLoc] && !plot[inst.loc]) return true; // can't plot, keep this in toPlot
                // sometimes you can derive a loc from these instructions reversed
                if (plot[inst.loc] && !plot[inst.guideLoc]) {
                    const [offX, offY] = inst.offset.map(off => off * -1);
                    const guideCoords = plot[inst.loc];
                    plot[inst.guideLoc] = { x: guideCoords.x + offX, y: guideCoords.y + offY };
                    return false; // this is resolved, move it from toPlot
                }
                // nope, this is a regular instruction
                const [offX, offY] = inst.offset;
                const guideCoords = plot[inst.guideLoc];
                plot[inst.loc] = { x: guideCoords.x + offX, y: guideCoords.y + offY };
                return false; // this is resolved, move it from toPlot
            } 
            if (inst.kind === 'between') {
                let plottedLoc = plot[inst.loc];
                let plottedBetween = inst.between.map(loc => plot[loc]);
                const plottedPoints = [...plottedBetween, plottedLoc].filter(loc => loc);
                if (plottedPoints.length !== 2) return true; // can't plot, keep this in toPlot
                const [coordsA, coordsB] = plottedPoints;
                const mult = plottedLoc ? 2 : 0.5;
                plot[inst.loc] = {
                    x: coordsA.x + (coordsB.x - coordsA.x) * mult,
                    y: coordsA.y + (coordsB.y - coordsA.y) * mult,
                };
                return false;
            }
            throw new Error('bad kind...');
        })
    }
    return plot;
}

export const solvePartOne = input => Object.values(plotLocations(input)['SHOVEL']).join();
export const solvePartTwo = input => Object.values(plotLocations(input, 'X')['X']).join();

// only runs with `npm run go`, not when imported by the tests
if (import.meta.main) {
    console.log(solvePartOne(test));
    console.log(solvePartOne(data));

    // console.log(solvePartTwo(data));
}
