import express from "express";
const app = express();
const PORT = 3000;
// Custom Middleware for Logging
const logger = (req, res, next) => {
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
app.get("/", (req, res) => {
    res.send("Welcome to Express TypeScript Server");
});
// About Route
app.get("/about", (req, res) => {
    res.send("This is the About Page");
});
// Student Route
app.get("/student", (req, res) => {
    res.json({
        id: 101,
        name: "Supriya",
        course: "AI & DS"
    });
});
// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
