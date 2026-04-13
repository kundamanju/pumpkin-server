const mongoose = require("mongoose")

const RegistrationSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },

    mobile: {
        type: String,
        require: true
    },

    email: {
        type: String,
        require: true
    },

    dob:  {
        type: Date,
        require: true
    },

    password: {
        type: String,
        require: true
    }
})

const customers = mongoose.model("Customers", RegistrationSchema)
module.exports = customers