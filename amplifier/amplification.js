import { diagnostic } from "../int_code/diagnostic.js";
import { permutations } from "jsr:@std/collections";

const data = Deno.readTextFileSync("data.txt").split(",").map(
  (x) => parseInt(x),
);

const result = permutations([1, 2, 3, 4, 0]).map((num) =>
  num.reduce((x, y) => diagnostic([...data], [y, x]), 0)
);

console.log(Math.max(...result));
