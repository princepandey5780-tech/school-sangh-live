
import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Building2,
  MapPin,
  Phone
} from "lucide-react";

function Centers() {
  const [centers, setCenters] = useState([
    {
      id: 1,
      name: "School Sangh Patna",
      code: "SS001",
      city: "Patna",
      phone: "9876543210"
    },
    {
      id: 2,
      name: "School Sangh Bihta",
      code: "SS002",
      city: "Bihta",
      phone: "9876543211"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    code: "",
    city: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setCenters(centers.map(center =>
        center.id === editingId
          ? { ...center, ...form }
          : center
      ));
    } else {
      setCenters([
        ...centers,
        { id: Date.now(), ...form }
      ]);
    }

    setForm({ name: "", code: "", city: "", phone: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (center) => {
    setForm({
      name: center.name,
      code: center.code,
      city: center.city,
      phone: center.phone
    });
    setEditingId(center.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this school center?")) {
      setCenters(centers.filter(center => center.id !== id));
    }
  };

  const filteredCenters = centers.filter(center =>
    center.name.toLowerCase().includes(search.toLowerCase()) ||
    center.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="centers-page">

      <div className="centers-header">
        <div>
          <h1>School Centers</h1>
          <p>Manage all school branches from one place.</p>
        </div>

        <button
          className="add-center-btn"
          onClick={() => {
            setForm({ name: "", code: "", city: "", phone: "" });
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add New Center
        </button>
      </div>

      <div className="center-summary">
        <Building2 size={28} />
        <div>
          <p>Total School Centers</p>
          <h2>{centers.length}</h2>
        </div>
      </div>

      {showForm && (
        <form className="center-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Center" : "Add New Center"}</h2>

          <input
            placeholder="School Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            placeholder="Center Code"
            value={form.code}
            onChange={e => setForm({ ...form, code: e.target.value })}
            required
          />

          <input
            placeholder="City"
            value={form.city}
            onChange={e => setForm({ ...form, city: e.target.value })}
            required
          />

          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            required
          />

          <button type="submit">
            {editingId ? "Update Center" : "Save Center"}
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
          placeholder="Search school or city..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="center-table">
        <table>
          <thead>
            <tr>
              <th>School Name</th>
              <th>Center Code</th>
              <th>City</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCenters.map(center => (
              <tr key={center.id}>
                <td><Building2 size={17} /> {center.name}</td>
                <td>{center.code}</td>
                <td><MapPin size={15} /> {center.city}</td>
                <td><Phone size={15} /> {center.phone}</td>
                <td>
                  <button onClick={() => handleEdit(center)}>
                    <Edit size={17} />
                  </button>

                  <button onClick={() => handleDelete(center.id)}>
                    <Trash2 size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCenters.length === 0 && (
          <p className="empty-message">No school centers found.</p>
        )}
      </div>

    </div>
  );
}

export default Centers;
