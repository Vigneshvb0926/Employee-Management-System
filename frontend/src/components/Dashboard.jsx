import { useGetEmployeesQuery } from "../services/employeeApi";

const Dashboard = () => {
    const { data, isLoading, error } = useGetEmployeesQuery();

    const employees = data?.employees || [];

    const totalEmployees = employees.length;

    const itEmployees = employees.filter(
        (emp) => emp.department === "IT"
    ).length;

    const hrEmployees = employees.filter(
        (emp) => emp.department === "HR"
    ).length;

    const financeEmployees = employees.filter(
        (emp) => emp.department === "Finance"
    ).length;

    const marketingEmployees = employees.filter(
        (emp) => emp.department === "Marketing"
    ).length;

    if (isLoading) return <p>Loading dashboard...</p>;

    if (error) return <p>Failed to load dashboard.</p>;

    return (
        <div className="dashboard">

            <h2>Employee Dashboard</h2>

            <div className="stats-container">

                <div className="stat-card">
                    <h3>Total Employee</h3>
                    <p>{totalEmployees}</p>
                </div>
                
                <div className="stat-card">
                    <h3>IT Employee</h3>
                    <p>{itEmployees}</p>
                </div>
                <div className="stat-card">
                    <h3>HR Employee</h3>
                    <p>{hrEmployees}</p>
                </div>

                <div className="stat-card">
                    <h3>Finance Employee</h3>
                    <p>{financeEmployees}</p>
                </div>

                <div className="stat-card">
                    <h3>Marketing Employee</h3>
                    <p>{marketingEmployees}</p>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;