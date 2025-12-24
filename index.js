const arr = [1, 2, 3];
const result = arr.map((x) => x * 3);
console.log(result);

const wrong = arr.map((x) => { x * 3; });
console.log(wrong);