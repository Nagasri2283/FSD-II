// Variable Type Annotations
let Name: string = "Supriya";
let a: number = 21;
let isstudent: boolean = true;

console.log("Name:", Name);
console.log("Age:", a);
console.log("Student:", isstudent);

// Function Type Annotations
function add(a: number, b: number): number {
    return a + b;
}

let sum: number = add(10, 20);
console.log("Sum:", sum);

// Array Type Annotation
let m: number[] = [85, 90, 95];
console.log("Marks:", m);

// Object Type Annotation
let student: { id: number; name: string } = {
    id: 101,
    name: "Supriya"
};

console.log("Student Details:", student);