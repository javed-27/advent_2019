const add = (x, y) => x + y;

const mul = (x, y) => x * y;

const data = Deno.readTextFileSync("instructions.txt").split(",").map(
  (x) => parseInt(x),
);

// const instructions = "1,9,10,3,2,3,11,0,99,30,40,50".split(",").map(
//   (x) => parseInt(x),
// );
//1 add
//2 mul
//99 hault

let verb = 0;
let noun = 0;
for (let i = 0; i <= 99; i++) {
  for (let j = 0; j <= 99; j++) {
    const instructions = [...data];
    instructions[1] = i;
    instructions[2] = j;

    let index = 0;

    while (index < instructions.length && instructions[index] !== 99) {
      const opcode = instructions[index];
      const input1 = instructions[index + 1];
      const input2 = instructions[index + 2];
      const reslutLocation = instructions[index + 3];

      const initCode = {
        1: add,
        2: mul,
      };

      const result = initCode[opcode](
        instructions[input1],
        instructions[input2],
      );
      instructions[reslutLocation] = result;
      if (result === 19690720) {
        noun = index + 1;
        verb = index + 2;
        console.log(100 * i + j);
      }
      index += 4;
    }
  }
}
