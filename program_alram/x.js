import { chunk } from "@std/collections";
import { instructions } from "./init_code.js";
const x = Deno.readTextFileSync("instructions.txt").split(",")
  .map(
    (x) => parseInt(x),
  );
console.log(chunk(x, 4));
