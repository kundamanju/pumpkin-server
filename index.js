const express = require("express")
const ConnectMongo = require("./DB")
const RegistrationSchema = require("./models/RegistrationModel")
const bcrypt = require("bcrypt");
const { model } = require("mongoose");

require("dotenv").config();


const app = express()
// to read request body
app.use(express.json())

ConnectMongo();

app.get("/", async (req, res) => {
    res.status(201).send("welcome...")
})

app.post("/register", async (req, res) => {

    try {
        const { name, mobile, dob, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10); // 10 = salt rounds
        console.log(dob);
        
        const customer = new RegistrationSchema({
            name, mobile, email, dob, password: hashedPassword, // Store hashed
        });

        await customer.save();
        res.status(201).send("User registered successfully");
    } catch (err) {
        res.status(500).send("Registration failed: " + err.message);
    }
})

app.listen(process.env.PORT, () => {
    console.log(`server is up and running on port ${process.env.PORT}`);
});