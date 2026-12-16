import { useState } from "react";
import { useEffect } from "react";
import { 
    useAddEmployeeMutation,
    useUpdateEmployeeMutation,
} from "../services/employeeApi";

const EmployeeForm = ({ selectedEmployee, setSelectedEmployee }) => {
    const [addEmployee, { isLoading: isAdding }] = useAddEmployeeMutation();
    const [updateEmployee, { isLoading: isUpdating }] = useUpdateEmployeeMutation();
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("IT");
    const [salary, setSalary] = useState("");

    useEffect(() => {
        if (selectedEmployee) {
            setName(selectedEmployee.name);
            setEmail(selectedEmployee.email);
            setDepartment(selectedEmployee.department);
            setSalary(selectedEmployee.salary);
        }
    }, [selectedEmployee]);

    const resetForm = () => {
        setName("");
        setEmail("");
        setDepartment("");
        setSalary("");
        setSelectedEmployee("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !salary) {
            alert("Please fill all fields");
            return;
        }

        if (Number(salary) <= 0) {
            alert("Salary must be greater than zero");
            return;
        }

        const employeeData = {
            name: name.trim(),
            email: email.trim(),
            department,
            salary: Number(salary)
        };

        try {
            if (selectedEmployee) {
                await updateEmployee({
                    id: selectedEmployee._id,
                    ...employeeData
                }).unwrap();

                alert("Employee updated successfully!");
            } else {
            await addEmployee(employeeData).unwrap();
          
            alert("Employee added successfully!");
          }
          
          resetForm();

        } catch (error) {
            console.error("Employee Save Error:", error);
            alert(error?.data?.message || "Failed to save employee");
        }
    };

    return (
        <div className="form-section">

            <h2>
                {selectedEmployee ? "Update Employee" : "Add New Employee"}
                </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Employee Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Employee Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                </select>

                <input
                    type="number"
                    placeholder="Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                />

                <button type="submit" disabled={isAdding || isUpdating}>
                    {isAdding || isUpdating 
                        ? "Saving..."
                         : "selectedEmployee"
                         ? "Update Employee"
                         : "Add Employee"}
                </button>

                {selectedEmployee && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>
        </div>
    );
};

export default EmployeeForm;