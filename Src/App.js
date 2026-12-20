import React, { useState } from "react";
import "./style.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: ""
  });
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.phone.trim() || !form.department) {
      alert("Please fill all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Enter a valid email address");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    if (editId !== null) {
      setStudents(students.map((s) =>
        s.id === editId ? { ...form, id: editId } : s
      ));
      setEditId(null);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }

    setForm({ name: "", email: "", phone: "", department: "" });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      department: student.department
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Register, manage and track student details</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editId ? "Edit Student" : "Student Registration"}</h2>

          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Full Name"
              value={form.name} onChange={handleChange} />

            <input name="email" type="email" placeholder="Email Address"
              value={form.email} onChange={handleChange} />

            <input name="phone" placeholder="10-digit Phone Number"
              value={form.phone} onChange={handleChange} />

            <select name="department" value={form.department}
              onChange={handleChange}>
              <option value="">Select Department</option>
              <option value="IT">Information Technology</option>
              <option value="CSE">Computer Science</option>
              <option value="ECE">Electronics</option>
              <option value="EEE">Electrical</option>
              <option value="MECH">Mechanical</option>
            </select>

            <button type="submit">
              {editId ? "Update Student" : "Register Student"}
            </button>
          </form>
        </section>

        <section className="list-card">
          <h2>Student Records ({students.length})</h2>

          <input className="search"
            placeholder="Search student by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredStudents.length === 0 ? (
            <p className="empty">No students found.</p>
          ) : (
            <div className="student-list">
              {filteredStudents.map((student) => (
                <div className="student" key={student.id}>
                  <div>
                    <h3>{student.name}</h3>
                    <p>{student.email}</p>
                    <p>{student.phone} | {student.department}</p>
                  </div>
                  <div className="actions">
                    <button className="edit"
                      onClick={() => handleEdit(student)}>Edit</button>
                    <button className="delete"
                      onClick={() => handleDelete(student.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
