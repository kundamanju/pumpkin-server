const express = require("express")
const ConnectMongo = require("./DB")
const Customers = require("./models/Customers")
const Login = require("./models/LoginModel")
const bcrypt = require("bcrypt");
const authenticateToken = require("./services/gatekeeper")
const { model } = require("mongoose");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const app = express()

app.use(express.json())

ConnectMongo();

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await Customers.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        // ✅ Create JWT token (with expiry)
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRETJWT_SECRET    ,
            { expiresIn: "1h" }   // ⏰ expires in 1 hour
        );

        res.status(200).json({
            message: "Login successful",
            token: `Bearer ${token}`   // ✅ send as Bearer
        });

    } catch (err) {
        res.status(500).json({ message: "Login failed", error: err.message });
    }
});

app.post("/register", async (req, res) => {

    try {
        const { name, mobile, dob, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10); // 10 = salt rounds


        const dateOfBirth = new Date(dob);

        const customer = new RegistrationSchema({
            name,
            mobile,
            email,
            dob: dateOfBirth,   // ✅ match schema
            password: hashedPassword
        });

        await customer.save();
        res.status(201).send("User registered successfully");
    } catch (err) {
        res.status(500).send("Registration failed: " + err.message);
    }
})

app.get("/profile", authenticateToken, (req, res) => {
  res.json({
    message: "Protected data",
    user: req.user
  });
});

app.listen(process.env.PORT, "0.0.0.0",() => {
    console.log(`server is up and running on port ${process.env.PORT}`);
});