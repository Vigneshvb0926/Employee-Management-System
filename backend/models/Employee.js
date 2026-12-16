const mongoose = require("mongoose");

const employeeSchema =  new mongoose.Schema({
    name: {
        type: String,
        rquired: true
    },

    email:{
        type: String,
        required: true,
        unique: true
    },

    department: {
        type: String,
        required: true
    },

    salary: {
        type: Number,
        required: true
    }
});

const Employee = mongoose.model("Employees", employeeSchema);

module.exports = Employee;