import express, { Request, Response } from "express";

const app = express();

// 3000 is the default port for local development
const PORT: number = 3000;

// Home route
app.get("/", (req: Request, res: Response): void => {
    res.send("<h1>Hello World</h1>");
});

// About route
app.get("/about", (req: Request, res: Response): void => {
    res.send("This server was built as a learning Express server.");
});

// API route
app.get("/api/status", (req: Request, res: Response): void => {
    res.json({
        active: true,
        version: "1.0.0",
        message: "Server is running"
    });
});

// Start the server
app.listen(PORT, (): void => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log("Press Ctrl+C to stop the server");
});