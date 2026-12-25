import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployees } from "../../services/employeeService";
import "../../styles/Dashboard.css";
import api from "../../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Safely get logged-in user details
  let user = {};

  try {
    user = JSON.parse(sessionStorage.getItem("user") || "{}");
  } catch (err) {
    console.error("Invalid user data:", err);
  }

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getEmployees();

      // Handle different API response formats
      if (Array.isArray(data)) {
        setEmployees(data);
      } else if (Array.isArray(data.employees)) {
        setEmployees(data.employees);
      } else {
        setEmployees([]);
        setError("Invalid employee data received from server.");
      }
    } catch (err) {
      console.error("Employee API error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to fetch employees. Please try again.",
      );

      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      employee.employeeId?.toLowerCase().includes(search) ||
      employee.name?.toLowerCase().includes(search) ||
      employee.email?.toLowerCase().includes(search) ||
      employee.department?.toLowerCase().includes(search) ||
      employee.designation?.toLowerCase().includes(search)
    );
  });

  // Employee Delete from backend
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      alert("h");
      alert(id);
      await api.delete(`/employees/${id}`);

      alert("Employee deleted successfully!");

      // Refresh employee list
      fetchEmployees();
    } catch (error) {
      console.error("Delete employee error:", error);

      alert(error.response?.data?.message || "Unable to delete employee.");
    }
  };

  // Fetch employees when dashboard loads
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Logout functionality
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  // Calculate dashboard statistics
  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active",
  );

  const departments = [
    ...new Set(employees.map((employee) => employee.department)),
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h2>Employee Management System</h2>

        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="dashboard-content">
        <h1>Welcome, {user.name || "User"}!</h1>

        <p>Employee Management Dashboard</p>

        {/* Dashboard Statistics */}
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Employees</h3>
            <p>{employees.length}</p>
          </div>

          <div className="dashboard-card">
            <h3>Active Employees</h3>
            <p>{activeEmployees.length}</p>
          </div>

          <div className="dashboard-card">
            <h3>Departments</h3>
            <p>{departments.length}</p>
          </div>
        </div>

        {/* Employee Table */}
        <section className="employee-section">
          <div className="employee-section-header">
            <h2>Employee List</h2>

            <div className="employee-actions">
              <input
                type="text"
                className="employee-search"
                placeholder="Search by ID, name, email, department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <button
                className="add-employee-button"
                onClick={() => navigate("/employees/add")}
              >
                + Add Employee
              </button>
            </div>
          </div>

          {/* Loading */}
          {loading && <p>Loading employees...</p>}

          {/* Error */}
          {!loading && error && (
            <div className="error-message">
              <p>{error}</p>

              <button onClick={fetchEmployees}>Retry</button>
            </div>
          )}

          {/* Employee Table */}
          {!loading && !error && (
            <div className="table-container">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((employee) => (
                      <tr key={employee._id}>
                        <td>{employee.employeeId}</td>

                        <td>{employee.name}</td>

                        <td>{employee.email}</td>

                        <td>{employee.department}</td>

                        <td>{employee.designation}</td>

                        <td>
                          <span
                            className={
                              employee.status === "Active"
                                ? "status-active"
                                : "status-inactive"
                            }
                          >
                            {employee.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="edit-button"
                            onClick={() =>
                              navigate(`/employees/edit/${employee._id}`)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleDelete(employee._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No employees found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
