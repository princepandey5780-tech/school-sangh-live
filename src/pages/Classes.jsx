
import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, BookOpen } from "lucide-react";

function Classes() {
  const [classes, setClasses] = useState([
    {
      id: 1,
      className: "10th",
      section: "A",
      teacher: "Ravi Kumar",
      center: "School Sangh Patna",
      students: 35
    },
    {
      id: 2,
      className: "9th",
      section: "B",
      teacher: "Neha Kumari",
      center: "School Sangh Bihta",
      students: 30
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    className: "",
    section: "",
    teacher: "",
    center: "",
    students: ""
  });

  const resetForm = () => {
    setForm({
      className: "",
      section: "",
      teacher: "",
      center: "",
      students: ""
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setClasses(classes.map((item) =>
        item.id === editingId ? { ...item, ...form } : item
      ));
    } else {
      setClasses([
        ...classes,
        { id: Date.now(), ...form }
      ]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      className: item.className,
      section: item.section,
      teacher: item.teacher,
      center: item.center,
      students: item.students
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this class?")) {
      setClasses(classes.filter((item) => item.id !== id));
    }
  };

  const filteredClasses = classes.filter((item) =>
    Object.values(item).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="centers-page">
      <div className="centers-header">
        <div>
          <h1>Classes Management</h1>
          <p>Manage classes and sections</p>
        </div>

        <button
          className="add-center-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Class
        </button>
      </div>

      <div className="center-summary">
        <BookOpen size={25} />
        <div>
          <h2>{classes.length}</h2>
          <p>Total Classes</p>
        </div>
      </div>

      {showForm && (
        <form className="center-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Class" : "Add New Class"}</h2>

          <input
            placeholder="Class Name (e.g. 10th)"
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            required
          />

          <input
            placeholder="Section (e.g. A)"
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
            required
          />

          <input
            placeholder="Class Teacher"
            value={form.teacher}
            onChange={(e) => setForm({ ...form, teacher: e.target.value })}
            required
          />

          <input
            placeholder="School Center"
            value={form.center}
            onChange={(e) => setForm({ ...form, center: e.target.value })}
            required
          />

          <input
            type="number"
            min="0"
            placeholder="Total Students"
            value={form.students}
            onChange={(e) => setForm({ ...form, students: e.target.value })}
            required
          />

          <button type="submit" className="add-center-btn">
            {editingId ? "Update Class" : "Save Class"}
          </button>

          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        </form>
      )}

      <div className="center-search">
        <Search size={18} />
        <input
          placeholder="Search class..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="center-table">
        <table>
          <thead>
            <tr>
              <th>Class</th>
              <th>Section</th>
              <th>Class Teacher</th>
              <th>School Center</th>
              <th>Students</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredClasses.map((item) => (
              <tr key={item.id}>
                <td>{item.className}</td>
                <td>{item.section}</td>
                <td>{item.teacher}</td>
                <td>{item.center}</td>
                <td>{item.students}</td>
                <td>
                  <button onClick={() => handleEdit(item)}>
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(item.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredClasses.length === 0 && (
              <tr>
                <td colSpan="6">No classes found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Classes;
