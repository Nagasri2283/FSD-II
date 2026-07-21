// Class implementation with access modifiers

class student {
    public name: string;
    private age: number;
    protected course: string;

    constructor(name: string, age: number, course: string) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

    public display(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Course:", this.course);
    }
}

let student1 = new student("supriya", 21, "AI & DS");

console.log("Student Name:", student1.name); // Accessible
student1.display();