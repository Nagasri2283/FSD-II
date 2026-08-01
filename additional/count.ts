let ar = [1, 2, 2, 3, 1, 4];

let count: any = {};

for (let num of ar) {
    count[num] = (count[num] || 0) + 1;
}

console.log(count);