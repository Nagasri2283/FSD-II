// any
let x: any = 10;
console.log(x);

x = "Hello";
console.log(x);

// unknown
let y: unknown = "TypeScript";

if (typeof y === "string") {
    console.log(y);
}

// void
function display(): void {
    console.log("This function does not return anything.");
}

display();