import express, { Request, Response, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';

const app = express();
const PORT: number = 3000;

app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    session({
        secret: 'your-secret-key',
        resave: false,
        saveUninitialized: true,
        cookie: {
            maxAge: 60000
        }
    })
);

// Authentication Middleware
const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    if (req.session.isLoggedIn) {
        next();
    } else {
        res.redirect('/login');
    }
};

// Login page
app.get('/login', (req: Request, res: Response) => {
    res.render('login', { error: null });
});

// Login POST
app.post('/login', (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (username === 'admin' && password === '123') {

        req.session.isLoggedIn = true;
        req.session.username = username;

        res.cookie('username', username, {
            maxAge: 60000
        });

        res.redirect('/dashboard');

    } else {
        res.render('login', {
            error: 'Invalid username or password'
        });
    }
});

// Dashboard
app.get(
    '/dashboard',
    authMiddleware,
    (req: Request, res: Response) => {

        const lastVisit =
            req.cookies.lastVisit || 'First time visiting';

        res.render('dashboard', {
            username: req.session.username,
            lastVisit: lastVisit
        });
    }
);

// Logout
app.get('/logout', (req: Request, res: Response) => {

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