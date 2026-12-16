import { useState } from "react";
import { 
    useGetEmployeesQuery,
    useDeleteEmployeeMutation
} from "../services/employeeApi";

const EmployeeList = ({ setSelectedEmployee }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");

    const {
        data,
        error,
        isLoading
    } = useGetEmployeesQuery();

    const [deleteEmployee, { isLoading: isDeleting }] =
        useDeleteEmployeeMutation();

    // Get employees from API response
    const employees = data?.employees || [];
    
    const filteredEmployees = employees.filter((emp) => {
        const matchesSearch = emp.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesDepartment = 
            departmentFilter === "All" ||
            emp.department === departmentFilter;
            
        return matchesSearch && matchesDepartment;
    });
      
    // Handle delete operation
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) {
            return;
        }

        try {
            await deleteEmployee(id).unwrap();
            alert("Employee deleted successfully!");
        } catch (error) {
            console.error("Delete Error:", error);
            alert(error?.data?.message || "Failed to delete employee");
        }
    };

    if (isLoading) return <p>Loading employees...</p>;

    if (error) return <p>Failed to load employees.</p>;

    const handleEdit = (employee) => {
        setSelectedEmployee(employee);
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <div>
            <h2>Employee List</h2>

            <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
            >
                <option value="All">All Departments</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option> 
            </select>

            <input
                type="text"
                placeholder="Search employee by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {filteredEmployees.length === 0 ? (
                <p>No matching employees found.</p>
            ) : (
                filteredEmployees.map((emp) => (
                    <div key={emp._id}>
                        <h3>{emp.name}</h3>
                        <p>Email: {emp.email}</p>
                        <p>Department: {emp.department}</p>
                        <p>Salary: {emp.salary}</p>

                        <button onClick={() => handleEdit(emp)}>
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(emp._id)}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Deleting..." : "Delete"}
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default EmployeeList;
