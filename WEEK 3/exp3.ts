// Class using readonly and static members

class Student1 {
    readonly rollNo: number;      // Read-only property
    name: string;
    static college: string = "SRKR Engineering College"; // Static property

    constructor(rollNo: number, name: string) {
        this.rollNo = rollNo;
        this.name = name;
    }

    display(): void {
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