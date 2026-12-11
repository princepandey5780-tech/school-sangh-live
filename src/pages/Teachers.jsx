
import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Users
} from "lucide-react";

function Teachers() {
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "Ravi Kumar",
      employeeId: "TE001",
      subject: "Mathematics",
      center: "School Sangh Patna",
      phone: "9876543210"
    },
    {
      id: 2,
      name: "Neha Kumari",
      employeeId: "TE002",
      subject: "English",
      center: "School Sangh Bihta",
      phone: "9876543211"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    subject: "",
    center: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setTeachers(teachers.map((teacher) =>
        teacher.id === editingId
          ? { ...teacher, ...form }
          : teacher
      ));
    } else {
      setTeachers([
        ...teachers,
        { id: Date.now(), ...form }
      ]);
    }

    setForm({
      name: "",
      employeeId: "",
      subject: "",
      center: "",
      phone: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (teacher) => {
    setForm({
      name: teacher.name,
      employeeId: teacher.employeeId,
      subject: teacher.subject,
      center: teacher.center,
      phone: teacher.phone
    });

    setEditingId(teacher.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this teacher?")) {
      setTeachers(teachers.filter((teacher) => teacher.id !== id));
    }
  };

  const filteredTeachers = teachers.filter((teacher) =>
    Object.values(teacher).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="centers-page">

      <div className="centers-header">
        <div>
          <h1>Teachers Management</h1>
          <p>Manage all school teachers</p>
        </div>

        <button
          className="add-center-btn"
          onClick={() => {
            setForm({
              name: "",
              employeeId: "",
              subject: "",
              center: "",
              phone: ""
            });
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Teacher
        </button>
      </div>

      <div className="center-summary">
        <Users size={25} />
        <div>
          <h2>{teachers.length}</h2>
          <p>Total Teachers</p>
        </div>
      </div>

      {showForm && (
        <form className="center-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Teacher" : "Add New Teacher"}</h2>

          <input
            placeholder="Teacher Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            placeholder="Employee ID"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            required
          />

          <input
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            required
          />

          <input
            placeholder="School Center"
            value={form.center}
            onChange={(e) => setForm({ ...form, center: e.target.value })}
            required
          />

          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />

          <button type="submit" className="add-center-btn">
            {editingId ? "Update Teacher" : "Save Teacher"}
          </button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="center-search">
        <Search size={18} />
        <input
          placeholder="Search teacher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="center-table">
        <table>
          <thead>
            <tr>
              <th>Teacher Name</th>
              <th>Employee ID</th>
              <th>Subject</th>
              <th>School Center</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTeachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.name}</td>
                <td>{teacher.employeeId}</td>
                <td>{teacher.subject}</td>
                <td>{teacher.center}</td>
                <td>{teacher.phone}</td>
                <td>
                  <button onClick={() => handleEdit(teacher)}>
                    <Edit size={16} />
                  </button>

                  <button onClick={() => handleDelete(teacher.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredTeachers.length === 0 && (
              <tr>
                <td colSpan="6">No teachers found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Teachers;
