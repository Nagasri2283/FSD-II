"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_session_1 = __importDefault(require("express-session"));
const app = (0, express_1.default)();
const PORT = 3000;
app.set('view engine', 'ejs');
// Middleware
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
app.use((0, express_session_1.default)({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 60000
    }
}));
// Authentication Middleware
const authMiddleware = (req, res, next) => {
    if (req.session.isLoggedIn) {
        next();
    }
    else {
        res.redirect('/login');
    }
};
// Login page
app.get('/login', (req, res) => {
    res.render('login', { error: null });
});
// Login POST
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '123') {
        req.session.isLoggedIn = true;
        req.session.username = username;
        res.cookie('username', username, {
            maxAge: 60000
        });
        res.redirect('/dashboard');
    }
    else {
        res.render('login', {
            error: 'Invalid username or password'
        });
    }
});
// Dashboard
app.get('/dashboard', authMiddleware, (req, res) => {
    const lastVisit = req.cookies.lastVisit || 'First time visiting';
    res.render('dashboard', {
        username: req.session.username,
        lastVisit: lastVisit
    });
});
// Logout
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send('Unable to logout');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
