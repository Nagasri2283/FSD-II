"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
// 3000 is the default port for local development
const PORT = 3000;
// Home route
app.get("/", (req, res) => {
    res.send("<h1>Hello World</h1>");
});
// About route
app.get("/about", (req, res) => {
    res.send("This server was built as a learning Express server.");
});
// API route
app.get("/api/status", (req, res) => {
    res.json({
        active: true,
        version: "1.0.0",
        message: "Server is running"
    });
});
// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log("Press Ctrl+C to stop the server");
});
