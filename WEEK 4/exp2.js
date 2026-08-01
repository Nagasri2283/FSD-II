"use strict";
// Generic Variable
let numbers = [10, 20, 30];
console.log("Generic Variable:", numbers);
// Generic Function
function show(value) {
    return value;
}
console.log("Number:", show(100));
console.log("String:", show("TypeScript"));
function displayLength(item) {
    console.log("Length:", item.length);
}
displayLength("Supriya");
displayLength([10, 20, 30]);
