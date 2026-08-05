import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT: number = 3000;

// Middleware to read JSON from request body
app.use(express.json());

// Sample data
let students = [
    { id: 1, name: "Supriya", course: "AI & DS" },
    { id: 2, name: "Rahul", course: "CSE" }
];

// GET - Display all students
app.get("/students", (req: Request, res: Response): void => {
    res.json(students);
});

// POST - Add a new student
app.post("/students", (req: Request, res: Response): void => {
    const student = req.body;
    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

// PUT - Update student using Route Parameter
app.put("/students/:id", (req: Request, res: Response): void => {
    const id = Number(req.params.id);
    const updatedStudent = req.body;

    const index = students.findIndex(student => student.id === id);

    if (index !== -1) {
        students[index] = updatedStudent;

        res.json({
            message: "Student updated successfully",
            student: updatedStudent
        });
    } else {
        res.status(404).json({
            message: "Student not found"
        });
    }
});

// DELETE - Delete student using Route Parameter
app.delete("/students/:id", (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start Server
app.listen(PORT, (): void => {
    console.log(`Server running at http://localhost:${PORT}`);
});