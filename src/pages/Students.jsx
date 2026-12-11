
import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  GraduationCap
} from "lucide-react";

function Students() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      roll: "ST001",
      className: "10th",
      center: "School Sangh Patna",
      phone: "9876543210"
    },
    {
      id: 2,
      name: "Priya Kumari",
      roll: "ST002",
      className: "9th",
      center: "School Sangh Bihta",
      phone: "9876543211"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    roll: "",
    className: "",
    center: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setStudents(students.map(student =>
        student.id === editingId
          ? { ...student, ...form }
          : student
      ));
    } else {
      setStudents([
        ...students,
        { id: Date.now(), ...form }
      ]);
    }

    setForm({
      name: "",
      roll: "",
      className: "",
      center: "",
      phone: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      roll: student.roll,
      className: student.className,
      center: student.center,
      phone: student.phone
    });

    setEditingId(student.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter(student => student.id !== id));
    }
  };

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.roll} ${student.className} ${student.center}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="centers-page">

      <div className="centers-header">
        <div>
          <h1>Students Management</h1>
          <p>Manage all school students from one place.</p>
        </div>

        <button
          className="add-center-btn"
          onClick={() => {
            setForm({
              name: "",
              roll: "",
              className: "",
              center: "",
              phone: ""
            });
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Student
        </button>
      </div>

      <div className="center-summary">
        <GraduationCap size={28} />
        <div>
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>
      </div>

      {showForm && (
        <form className="center-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Student" : "Add New Student"}</h2>

          <input
            placeholder="Student Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            placeholder="Roll Number"
            value={form.roll}
            onChange={e => setForm({ ...form, roll: e.target.value })}
            required
          />

          <input
            placeholder="Class (e.g. 10th)"
            value={form.className}
            onChange={e => setForm({ ...form, className: e.target.value })}
            required
          />

          <input
            placeholder="School Center"
            value={form.center}
            onChange={e => setForm({ ...form, center: e.target.value })}
            required
          />

          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            required
          />

          <button type="submit">
            {editingId ? "Update Student" : "Save Student"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="center-search">
        <Search size={20} />
        <input
          placeholder="Search student, roll number or class..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="center-table">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Roll Number</th>
              <th>Class</th>
              <th>School Center</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.roll}</td>
                <td>{student.className}</td>
                <td>{student.center}</td>
                <td>{student.phone}</td>
                <td>
                  <button onClick={() => handleEdit(student)}>
                    <Edit size={16} />
                  </button>

                  <button onClick={() => handleDelete(student.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Students;
