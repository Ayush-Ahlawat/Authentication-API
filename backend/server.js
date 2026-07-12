
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];

app.get("/", (req, res) => {
    res.send("Authentication API Running 🚀");
});

// Signup API
app.post("/signup", async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({
        name,
        email,
        password: hashedPassword
    });

    res.json({
        message: "User Registered Successfully"
    });

});

// Login API
app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = users.find((u) => u.email === email);

    if (!user) {
        return res.status(400).json({
            message: "User Not Found"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Wrong Password"
        });
    }

    const token = jwt.sign(
        { email: user.email },
        "mysecretkey",
        { expiresIn: "1h" }
    );

    res.json({
        message: "Login Successful",
        token
    });

});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});