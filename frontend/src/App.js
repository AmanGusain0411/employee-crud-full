import React, {
  useEffect,
  useState,
} from "react";

import api from "./api";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";

function App() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const fetchEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSave = async (employee) => {
    if (employee.id) {
      await api.put(
        `/employees/${employee.id}`,
        employee
      );
    } else {
      await api.post("/employees", employee);
    }

    setSelectedEmployee(null);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    await api.delete(`/employees/${id}`);
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Employee Management System</h1>

      <EmployeeForm
        selectedEmployee={selectedEmployee}
        onSave={handleSave}
      />

      <hr />

      <EmployeeList
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;