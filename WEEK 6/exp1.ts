import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 3000;

// GET request - Return JSON data
app.get("/students", (req: Request, res: Response) => {
    const students = [
        {
            id: 101,
            name: "Supriya",
            course: "AI & DS",
            year: 3
        },
        {
            id: 102,
            name: "Rahul",
            course: "CSE",
            year: 2
        },
        {
            id: 103,
            name: "Anjali",
            course: "ECE",
            year: 4
        }
    ];

    res.json(students);
});

// Home Route
app.get("/", (req: Request, res: Response) => {
    res.send("Welcome to Express TypeScript Server");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});