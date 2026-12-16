import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    employees: [
        {
            id: 1,
            name: "Vicky",
            email: "vicky@gmail.com",
            department: "IT",
            salary: 30000
        },
        {
            id: 2,
            name: "Vignesh",
            email: "vignesh@gmail.com",
            department: "HR",
            salary: 38000
        }
    ]
};

const employeeSlice = createSlice({
    name: "employees",
    initialState,
    reducers: {
        addEmployee: (state, action) => {
            state.employees.push(action.payload);
        },

        deleteEmployee: (state, action) => {
            state.employees = state.employees.filter(
                (emp) => emp.id !== action.payload
            );
        }
    }
});

export const { addEmployee, deleteEmployee } = employeeSlice.actions;

export default employeeSlice.reducer;