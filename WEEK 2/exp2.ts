// Arrow function to add two numbers
const added = (a: number, b: number): number => {
    return a + b;
};

// Arrow function to find square
const square = (num: number): number => {
    return num * num;
};

// Arrow function without parameters
const message = (): void => {
    console.log("Arrow Functions in TypeScript");
};

message();
console.log("Sum =", added(15, 25));
console.log("Square =", square(6));