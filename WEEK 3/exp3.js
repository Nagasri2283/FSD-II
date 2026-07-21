"use strict";
// Class using readonly and static members
class Student1 {
    rollNo; // Read-only property
    name;
    static college = "SRKR Engineering College"; // Static property
    constructor(rollNo, name) {
        this.rollNo = rollNo;
        this.name = name;
    }
    display() {
        console.log("Roll No:", this.rollNo);
        console.log("Name:", this.name);
        console.log("College:", Student1.college);
    }
}
// Creating objects
let s1 = new Student1(101, "Supriya");
let s2 = new Student1(102, "Rahul");
// Display details
s1.display();
console.log();
s2.display();
