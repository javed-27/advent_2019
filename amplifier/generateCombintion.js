const combinations = [];
for (let i = 0; i < 4444; i++) {
  combinations.push(i);
}

Deno.writeTextFileSync("range.txt", combinations);
