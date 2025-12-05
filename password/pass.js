const range = [];

const isValidCombination = (num) => {
  let index = 0;
  let status = false;
  const criteria = {};
  while (index < num.length - 1 && num.length <= 6) {
    if (num[index] > num[index + 1]) {
      return false;
    }

    if (num[index] === num[index + 1]) {
      const key = criteria[num[index]];
      criteria[num[index]] = (key | 0) + 1;
      status = true;
    }
    index++;
  }
  const combinations = Object.entries(criteria).flat().includes(1);
  return status && combinations;
};

for (let index = 197487; index < 673251; index++) {
  range.push(index);
}

const validCombinations = [];
for (let index = 0; index < range.length; index++) {
  if (isValidCombination(range[index] + "")) {
    validCombinations.push(range[index]);
  }
}

console.log(validCombinations.length);
