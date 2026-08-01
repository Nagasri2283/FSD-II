// Class implementation with constructor

class Student {
    id: number;
    name: string;
    course: string;

    // Constructor
    constructor(id: number, name: string, course: string) {
        this.id = id;
        this.name = name;
        this.course = course;
    }

    // Method
    display(): void {
        console.log("Student ID:", this.id);
        console.log("Student Name:", this.name);
        console.log("Course:", this.course);
    }
}

// Creating an object
let student2 = new Student(101, "Supriya", "AI & DS");

// Calling the method
student2.display();