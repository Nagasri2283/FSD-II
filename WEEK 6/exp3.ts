import express from "express";
import type { Request, Response, NextFunction } from "express";

const app = express();
const PORT: number = 3000;

// Custom Middleware for Logging
const logger = (req: Request, res: Response, next: NextFunction): void => {
    console.log("------ Request Received ------");
    console.log(`Method : ${req.method}`);
    console.log(`URL    : ${req.url}`);
    console.log(`Time   : ${new Date().toLocaleString()}`);
    console.log("------------------------------");

    next(); // Pass control to the next middleware or route
};

// Use the middleware
app.use(logger);

// Home Route
app.get("/", (req: Request, res: Response): void => {
    res.send("Welcome to Express TypeScript Server");
});

// About Route
app.get("/about", (req: Request, res: Response): void => {
    res.send("This is the About Page");
});

// Student Route
app.get("/student", (req: Request, res: Response): void => {
    res.json({
        id: 101,
        name: "Supriya",
        course: "AI & DS"
    });
});

// Start Server
app.listen(PORT, (): void => {
    console.log(`Server is running at http://localhost:${PORT}`);
});