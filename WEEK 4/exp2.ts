// Generic Variable
let numbers: Array<number> = [10, 20, 30];

console.log("Generic Variable:", numbers);

// Generic Function
function show<T>(value: T): T {
    return value;
}

console.log("Number:", show<number>(100));
console.log("String:", show<string>("TypeScript"));

// Generic Constraint
interface Length {
    length: number;
}

function displayLength<T extends Length>(item: T): void {
    console.log("Length:", item.length);
}

displayLength("Supriya");
displayLength([10, 20, 30]);