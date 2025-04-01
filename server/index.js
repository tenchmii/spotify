const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    user: "root",
    host: "localhost",
    password: "",
    database: "spotify",
});

app.post('/register', (req, res) => {
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;

    db.query(
        "INSERT INTO user (username, email, password) VALUES (?,?,?)", 
        [username, email, password], 
        (err, result) => {
            if (err) {
                console.log(err);
                res.status(500).send({ message: "Registration failed" });
            } else {
                res.status(200).send({ message: "User registered successfully" });
            }
        }
    );
});

app.listen(3001, () => {
    console.log("running server");
});