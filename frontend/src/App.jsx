import { useState } from "react";
import Dashboard from "./components/Dashboard";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import './App.css';

function App() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  return (
    <div className="app">
      <h1>Employee Management System</h1>

      <Dashboard />

      <EmployeeForm 
        selectedEmployee={selectedEmployee}
        setSelectedEmployee={setSelectedEmployee}
      />

      <EmployeeList 
        setSelectedEmployee={setSelectedEmployee}
      />
    </div>
  );
}

export default App;
