import { areDeepEqual } from "./areEqual.js";
const data = Deno.readTextFileSync("data.txt").split("\n");
const wire1 = data[0].split(",");
const wire2 = data[1].split(",");
const centeralPort = [0, 0];
const wire1Positions = [[...centeralPort]];
const wire2Positions = [[...centeralPort]];
const wire1Steps = [0];
const wire2Steps = [0];

const move = (steps, i, j, arr, stepCount) => {
  let [initialx, initialy] = arr.at(-1);
  for (let index = 0; index < steps; index++) {
    initialx += i;
    initialy += j;
    let previousStep = stepCount.at(-1);
    stepCount.push(++previousStep);
    arr.push([initialx, initialy]);
  }
};

const executeInstructions = (instruction, arr, stepCount) => {
  const [direction, steps] = [instruction[0], instruction.slice(1)];

  const moves = {
    "R": () => move(steps, 0, 1, arr, stepCount),
    "D": () => move(steps, 1, 0, arr, stepCount),
    "L": () => move(steps, 0, -1, arr, stepCount),
    "U": () => move(steps, -1, 0, arr, stepCount),
  };
  return moves[direction]();
};

wire1.map((x) => executeInstructions(x, wire1Positions, wire1Steps));
wire2.map((x) => executeInstructions(x, wire2Positions, wire2Steps));
const intersection = [];
const intersectionPoints = [];
for (let i = 1; i < wire1Positions.length; i++) {
  for (let j = 1; j < wire2Positions.length; j++) {
    if (areDeepEqual(wire1Positions[i], wire2Positions[j])) {
      intersection.push([
        wire2Positions[j],
      ]);
      intersectionPoints.push([i, j]);
    }
  }
}

const steps = Math.min(...intersectionPoints.map((
  x,
) => (wire1Steps[x[0]] + wire2Steps[x[1]])));
console.log(steps);
