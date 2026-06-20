import React, { useState, useEffect } from "react";

function EmployeeForm({ selectedEmployee, onSave }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    if (selectedEmployee) {
      setName(selectedEmployee.name);
      setEmail(selectedEmployee.email);
      setDepartment(selectedEmployee.department);
    }
  }, [selectedEmployee]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      id: selectedEmployee?.id,
      name,
      email,
      department,
    });

    setName("");
    setEmail("");
    setDepartment("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>
        {selectedEmployee
          ? "Edit Employee"
          : "Add Employee"}
      </h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      />

      <br /><br />

      <button type="submit">
        {selectedEmployee ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default EmployeeForm;