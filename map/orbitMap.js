let count = 0;
const PathOfYou = [];
const PathOfSanta = [];
const data = Deno.readTextFileSync("mapData.txt").split("\n");
const mapData = data.map((orbit) => orbit.split(")"));
const MapObject = {};
mapData.map((x) => MapObject[x[1]] = x[0]);

const DirectIndirectCount = (MapObject, key, arr) => {
  if (MapObject[key] === undefined) {
    return 0;
  } else {
    arr.push(MapObject[key]);
  }
  return DirectIndirectCount(MapObject, MapObject[key], arr);
};
DirectIndirectCount(MapObject, MapObject["SAN"], PathOfSanta);
DirectIndirectCount(MapObject, MapObject["YOU"], PathOfYou);
// mapData.map((x) => DirectIndirectCount(MapObject, x[1]));
for (let index = 0; index < PathOfSanta.length; index++) {
  if (PathOfYou.includes(PathOfSanta[index])) {
    count = index + PathOfYou.indexOf(PathOfSanta[index]) + 2;
    break;
  }
}
console.log(count);
