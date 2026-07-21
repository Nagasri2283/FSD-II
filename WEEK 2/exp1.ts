// Function with parameters and return type
function add(a: number, b: number): number {
    return a + b;
}

// Function with no return type
function display(name: string): void {
    console.log("Name:", name);
}

// Function returning a string
function college(): string {
    return "SRKR Engineering College";
}

let sum = add(15, 25);

console.log("Sum =", sum);
display("Supriya");
console.log("College =", college());