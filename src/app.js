import express from 'express';
import path from 'path';
import { userRouter } from './routes/user-routes.js';
import session from 'express-session';
import { authRouter } from './routes/auth-routes.js';
import { postRouter } from './routes/post-routes.js';
import homeController from './controllers/home-controller.js';

const app = express();
app.use(express.static(path.join(process.cwd(), 'public')));
app.use(express.urlencoded({extended: false}));
app.use(express.json());

app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
}));

app.use((req, res, next) => {
    req.session.routes = req.session.routes || [];
    req.session.routes.push(req.url);
    res.locals.user = req.session.user || null;
    next();
});

app.set("view engine", "ejs");
app.set("views", "src/views");

app.get('/', homeController.renderHome);

app.use('/user', userRouter);
app.use('/auth', authRouter);
app.use('/post', postRouter);

app.use((req, res) => {
    res.status(404).send("NOT FOUND");
});

app.listen(3000, () => {
    console.log("ESCUTANDO NA PORTA 3000");
});