"use strict";
// Class implementation with access modifiers
class student {
    name;
    age;
    course;
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }
    display() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Course:", this.course);
    }
}
let student1 = new student("supriya", 21, "AI & DS");
console.log("Student Name:", student1.name); // Accessible
student1.display();
