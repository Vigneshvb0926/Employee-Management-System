const Employee = require("../models/Employee");

//CREATE EMPLOYEE
const createEmployee = async (req, res) => {
    try {
        const {name, email, department, salary} = req.body;

        const employee = new Employee({
            name,
            email,
            department,
            salary
        });

        const savedEmployee = await employee.save();

        res.status(201).json({
            success: true,
            message: "Employee created successfully",
            employee: savedEmployee
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
                message: "Failed to create employee",
                error: error.message
        });
    }
};

//Get all employees
const getEmployees = async (req, res) => {
    try{
        const employees = await Employee.find();

    res.status(200).json({
        success: true,
        count: employees.length,
        employees
    });

    } catch (error) {
        res.status(500).json({
        success: false,
        message: "Failed to fetch employees",
        error: error.message
    });

    }
};

// Get employee by ID
const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!require("mongoose").isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }

        const employee = await Employee.findById(id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            employee
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch employee",
            error: error.message
        });
    }
};

//UPDATE EMPLOYEE
const updateEmployee = async (req, res) => {
    try{
        const { id } = req.params;

        if (!require("mongoose").isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }

        const updatedEmployee = await Employee.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedEmployee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            employee: updatedEmployee
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        
        res.status(500).json({
            success: false,
            message: "Failed to update employee",
            error: error.message
        });
    }
};

//DELETE EMPLOYEE
const deleteEmployee = async (req, res) => {
    try{
        const { id } = req.params;

        if (!require("mongoose").isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }

        const deleteEmployee = await Employee.findByIdAndDelete(id);

        if (!deleteEmployee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee deleted successfully",
            employee: deleteEmployee
        });

    } catch (error) {
            res.status(500).json({
            success: false,
            message: "Failed to delete employee",
            error: error.message
        });
    }
};

module.exports = {
    createEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
