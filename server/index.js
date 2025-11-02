const express = require("express");
const http = require("http");
const path = require("path");
const bodyParser = require("body-parser");
const helmet = require("helmet");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

const connectdb = require("./config/db");

const courseRouter = require("./controllers/Course");
const studentRouter = require("./controllers/Students");
const enquiryRouter = require("./controllers/Dlt");
const router = express.Router(),
    { signup, signin } = require('./controllers/auth');
const verifyToken = require('./middleware/auth');

const port = process.env.PORT || 5000;

app.use(cors({
    origin: 'http://localhost:5173',
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type,Authorization'
}));

app.use(express.json());

// tells express which template engine to use
// app.set('view engine', 'ejs');

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.static(__dirname + '/'));

// Routers
app.use(courseRouter);
app.use(studentRouter);
app.use(enquiryRouter);
app.use(router);

app.get('/', function (req, res) {
    res.status(200).sendFile(path.join(__dirname, './public/demo.html'))
});
app.get("/form", function (req, res) {
    res.status(200).sendFile(path.join(__dirname, "./public/form.html"));
});
app.get("/course", function (req, res) {
    res.status(200).sendFile(path.join(__dirname, "./public/course.html"));
});
app.get('/test', function (req, res) {
    res.status(200).sendFile(path.join(__dirname, './public/test.html'));
});
router.get('/signup', signup, function (req, res) {
    res.status(200).sendFile(path.join(__dirname, "./public/enquiry.html"));
});
router.get('/signin', signin, function (req, res) {
    res.sendFile(path.join(__dirname, "./public/enquiry.html"));
});

router.get('/check', verifyToken, function (req, res) {
    if (req.user === "undefined") {
        res.status(403).send({ msg: 'Invalid Token' });
    }
    else {
        res.status(200).send({ msg: "Token Verified" });
    }
});

connectdb();

app.listen(port);
console.log('Server is running');
