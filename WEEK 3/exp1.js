"use strict";
// Class implementation with constructor
class Student {
    id;
    name;
    course;
    // Constructor
    constructor(id, name, course) {
        this.id = id;
        this.name = name;
        this.course = course;
    }
    // Method
    display() {
        console.log("Student ID:", this.id);
        console.log("Student Name:", this.name);
        console.log("Course:", this.course);
    }
}
// Creating an object
let student1 = new Student(101, "Supriya", "AI & DS");
// Calling the method
student1.display();
