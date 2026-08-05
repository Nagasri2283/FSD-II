import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req: Request, res: Response) => {
    res.send("Welcome to Express TypeScript Server");
});

// Route Parameter Example
// URL: http://localhost:3000/user/101
app.get("/user/:id", (req: Request, res: Response) => {
    const id = req.params.id;

    res.send(`User ID: ${id}`);
});

// Multiple Route Parameters
// URL: http://localhost:3000/student/101/Supriya
app.get("/student/:id/:name", (req: Request, res: Response) => {
    const { id, name } = req.params;

    res.json({
        id,
        name
    });
});

// Query Parameter Example
// URL: http://localhost:3000/search?course=AIDS&year=3
app.get("/search", (req: Request, res: Response) => {
    const { course, year } = req.query;

    res.json({
        course,
        year
    });
});

// Route + Query Parameters
// URL: http://localhost:3000/product/10?category=Electronics
app.get("/product/:id", (req: Request, res: Response) => {
    const id = req.params.id;
    const category = req.query.category;

    res.json({
        productId: id,
        category
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});