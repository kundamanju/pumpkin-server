const mongoose = require("mongoose")

const Customers = new mongoose.Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    dob: { type: Date, required: true },
    password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Customers", Customers);