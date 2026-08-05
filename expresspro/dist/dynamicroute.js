"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const PORT = 3000;
// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Express TypeScript Server");
});
// Route Parameter Example
// URL: http://localhost:3000/user/101
app.get("/user/:id", (req, res) => {
    const id = req.params.id;
    res.send(`User ID: ${id}`);
});
// Multiple Route Parameters
// URL: http://localhost:3000/student/101/Supriya
app.get("/student/:id/:name", (req, res) => {
    const { id, name } = req.params;
    res.json({
        id,
        name
    });
});
// Query Parameter Example
// URL: http://localhost:3000/search?course=AIDS&year=3
app.get("/search", (req, res) => {
    const { course, year } = req.query;
    res.json({
        course,
        year
    });
});
// Route + Query Parameters
// URL: http://localhost:3000/product/10?category=Electronics
app.get("/product/:id", (req, res) => {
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
