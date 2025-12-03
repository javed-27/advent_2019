const data = Deno.readTextFileSync("data.txt").split("\n");
// const data = [100756];

const individualFuel = (mass) => {
  const fuel = Math.floor(mass / 3) - 2;
  if (fuel <= 0) {
    return 0;
  } else {
    return fuel + individualFuel(fuel);
  }
};

const totalFuel = data.map((x) => parseInt(x)).map(individualFuel).reduce(
  (sum, fuel) => sum += fuel,
  0,
);
console.log(totalFuel);
