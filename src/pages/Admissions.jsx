
import React, { useState } from "react";

function Admissions() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      father: "Ramesh Kumar",
      mobile: "9876543210",
      className: "10th",
      center: "Patna",
      date: "2026-12-01",
      status: "Approved"
    },
    {
      id: 2,
      name: "Priya Kumari",
      father: "Suresh Kumar",
      mobile: "9876543211",
      className: "9th",
      center: "Bihta",
      date: "2026-12-05",
      status: "Pending"
    }
  ]);

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: "",
    father: "",
    mobile: "",
    className: "10th",
    center: "Patna",
    date: "",
    status: "Pending"
  };

  const [form, setForm] = useState(emptyForm);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setStudents(students.map(s =>
        s.id === editId ? { ...form, id: editId } : s
      ));
      setEditId(null);
    } else {
      setStudents([...students, {
        ...form,
        id: Date.now()
      }]);
    }

    setForm(emptyForm);
  };

  const handleEdit = (student) => {
    setForm({ ...student });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this admission?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.mobile.includes(search)
  );

  return (
    <div className="admissions-page">
      <h1>Admissions Management</h1>
      <p>Manage new student admissions</p>

      <div className="admission-stats">
        <div>Total Admissions: {students.length}</div>
        <div>Approved: {students.filter(s => s.status === "Approved").length}</div>
        <div>Pending: {students.filter(s => s.status === "Pending").length}</div>
      </div>

      <div className="admission-card">
        <h3>{editId ? "Edit Admission" : "Add New Admission"}</h3>

        <form onSubmit={handleSubmit} className="admission-form">
          <input
            placeholder="Student Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            placeholder="Father Name"
            value={form.father}
            onChange={e => setForm({ ...form, father: e.target.value })}
            required
          />

          <input
            placeholder="Mobile Number"
            type="tel"
            pattern="[0-9]{10}"
            maxLength="10"
            value={form.mobile}
            onChange={e => setForm({ ...form, mobile: e.target.value })}
            required
          />

          <select
            value={form.className}
            onChange={e => setForm({ ...form, className: e.target.value })}
          >
            <option>10th</option>
            <option>9th</option>
            <option>8th</option>
            <option>7th</option>
            <option>6th</option>
            <option>5th</option>
          </select>

          <select
            value={form.center}
            onChange={e => setForm({ ...form, center: e.target.value })}
          >
            <option>Patna</option>
            <option>Bihta</option>
          </select>

          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            required
          />

          <select
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
          >
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>

          <button type="submit">
            {editId ? "Update Admission" : "Add Admission"}
          </button>

          {editId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setEditId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="admission-card">
        <h3>Admission Records</h3>

        <input
          className="admission-search"
          placeholder="Search student or mobile..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="admission-table">
          <table>
            <thead>
              <tr>
                <th>Admission No.</th>
                <th>Student</th>
                <th>Father</th>
                <th>Mobile</th>
                <th>Class</th>
                <th>Center</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((s, index) => (
                <tr key={s.id}>
                  <td>ADM-{String(index + 1).padStart(3, "0")}</td>
                  <td>{s.name}</td>
                  <td>{s.father}</td>
                  <td>{s.mobile}</td>
                  <td>{s.className}</td>
                  <td>{s.center}</td>
                  <td>{s.date}</td>
                  <td>
                    <span className={`admission-status ${s.status.toLowerCase()}`}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(s)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(s.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="9">No admission found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Admissions;
