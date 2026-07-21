"use strict";
// any
let x = 10;
console.log(x);
x = "Hello";
console.log(x);
// unknown
let y = "TypeScript";
if (typeof y === "string") {
    console.log(y);
}
// void
function display() {
    console.log("This function does not return anything.");
}
display();
