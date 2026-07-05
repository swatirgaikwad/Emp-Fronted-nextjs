"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const API = "http://localhost:5236/api/Employee";

  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState({
    id: 0,
    name: "",
    email: "",
    department: "",
  });
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    getEmployees();
  }, []);

  const getEmployees = async () => {
    const res = await fetch(API);
    setEmployees(await res.json());
  };

  const saveEmployee = async () => {
    await fetch(edit ? `${API}/${employee.id}` : API, {
      method: edit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    });

    getEmployees();
    setEmployee({ id: 0, name: "", email: "", department: "" });
    setEdit(false);
  };

  const deleteEmployee = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    getEmployees();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Employee CRUD</h2>

      <input
        placeholder="Name"
        value={employee.name}
        onChange={(e) =>
          setEmployee({ ...employee, name: e.target.value })
        }
      />
      <br /><br />

      <input
        placeholder="Email"
        value={employee.email}
        onChange={(e) =>
          setEmployee({ ...employee, email: e.target.value })
        }
      />
      <br /><br />

      <input
        placeholder="Department"
        value={employee.department}
        onChange={(e) =>
          setEmployee({ ...employee, department: e.target.value })
        }
      />
      <br /><br />

      <button onClick={saveEmployee}>
        {edit ? "Update" : "Add"}
      </button>

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button
                  onClick={() => {
                    setEmployee(emp);
                    setEdit(true);
                  }}
                >
                  Edit
                </button>

                <button onClick={() => deleteEmployee(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}