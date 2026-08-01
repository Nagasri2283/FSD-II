let arr = [1, 2, 3, 4, 5];

let n3 = 2;

let result = [...arr.slice(n3), ...arr.slice(0, n3)];

console.log(result);