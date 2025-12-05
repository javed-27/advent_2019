let inputNO = 0;
let output = 0;
let lastOpcode = 0;
const add = (instructions, opcode, index) => {
  const input1 =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  const input2 =
    instructions[(+opcode[1]) ? index + 2 : instructions[index + 2]];
  instructions[(+opcode[0]) ? index + 3 : instructions[index + 3]] = input1 +
    input2;
  return index + 4;
};

const mul = (instructions, opcode, index) => {
  const input1 =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  const input2 =
    instructions[(+opcode[1]) ? index + 2 : instructions[index + 2]];
  instructions[(+opcode[0]) ? index + 3 : instructions[index + 3]] = input1 *
    input2;
  return index + 4;
};

const userInput = (instructions, index, inputData) => {
  const input = inputData[inputNO];
  inputNO++;
  instructions[instructions[index + 1]] = parseInt(input);
  return index + 2;
};

const display = (instructions, index, opcode) => {
  const result =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  output = result;
  return index + 2;
};

const isTrue = (instructions, index, opcode) => {
  const truthyValue =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  if (truthyValue) {
    return instructions[(+opcode[1]) ? index + 2 : instructions[index + 2]];
  }
  return index + 3;
};

const isFalse = (instructions, index, opcode) => {
  const truthyValue =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  if (!truthyValue) {
    return instructions[(+opcode[1]) ? index + 2 : instructions[index + 2]];
  }
  return index + 3;
};

const isLessThan = (instructions, index, opcode) => {
  const firstParameter =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  const secondParameter =
    instructions[(+opcode[1]) ? index + 2 : instructions[index + 2]];
  let value = 0;
  if (firstParameter < secondParameter) {
    value = 1;
  }

  instructions[(+opcode[0]) ? index + 3 : instructions[index + 3]] = value;
  return index + 4;
};

const isEquals = (instructions, index, opcode) => {
  const firstParameter =
    instructions[(+opcode[2]) ? index + 1 : instructions[index + 1]];
  const secondParameter =
    instructions[(+opcode[1]) ? index + 2 : instructions[index + 2]];
  let value = 0;
  if (firstParameter === secondParameter) {
    value = 1;
  }

  instructions[(+opcode[0]) ? index + 3 : instructions[index + 3]] = value;
  return index + 4;
};

export const diagnostic = (instructions, inputData) => {
  inputNO = 0;
  output = 0;

  let index = 0;
  while (index < instructions.length && instructions[index] !== 99) {
    let opcode = instructions[index];
    console.log(inputData);

    opcode = opcode.toString().padStart(5, "0");

    const initCode = {
      "01": () => add(instructions, opcode, index),
      "02": () => mul(instructions, opcode, index),
      "03": () => userInput(instructions, index, inputData),
      "04": () => display(instructions, index, opcode),
      "05": () => isTrue(instructions, index, opcode),
      "06": () => isFalse(instructions, index, opcode),
      "07": () => isLessThan(instructions, index, opcode),
      "08": () => isEquals(instructions, index, opcode),
    };
    index = initCode[opcode.slice(3)]();
    lastOpcode = instructions[index];
  }

  return output;
};

// const data = Deno.readTextFileSync("data.txt").split(",").map(
//   (x) => parseInt(x),
// );

// console.log(diagnostic(data, [5]));
