
import React, { useState } from "react";

function Settings() {
  const [school, setSchool] = useState({
    name: "School Sangh",
    address: "Patna, Bihar",
    phone: "9876543210",
    email: "schoolsangh@gmail.com",
    session: "2026-2027"
  });

  const [subjects, setSubjects] = useState([
    "Mathematics",
    "English",
    "Science",
    "Computer"
  ]);

  const [newSubject, setNewSubject] = useState("");

  const [admin, setAdmin] = useState({
    name: "Super Admin",
    email: "admin@schoolsangh.com"
  });

  const saveSettings = (e) => {
    e.preventDefault();
    alert("Settings Saved Successfully!");
  };

  const addSubject = () => {
    if (newSubject.trim()) {
      setSubjects([...subjects, newSubject.trim()]);
      setNewSubject("");
    }
  };

  const removeSubject = (subject) => {
    setSubjects(subjects.filter(s => s !== subject));
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>
      <p>Manage school information and preferences</p>

      <form onSubmit={saveSettings}>
        <div className="settings-card">
          <h3>School Information</h3>

          <label>School Name</label>
          <input value={school.name}
            onChange={e => setSchool({...school, name: e.target.value})} />

          <label>Address</label>
          <input value={school.address}
            onChange={e => setSchool({...school, address: e.target.value})} />

          <label>Contact Number</label>
          <input value={school.phone}
            onChange={e => setSchool({...school, phone: e.target.value})} />

          <label>Email Address</label>
          <input type="email" value={school.email}
            onChange={e => setSchool({...school, email: e.target.value})} />

          <label>Academic Session</label>
          <select value={school.session}
            onChange={e => setSchool({...school, session: e.target.value})}>
            <option>2026-2027</option>
            <option>2027-2028</option>
            <option>2028-2029</option>
          </select>

          <button type="submit">Save School Details</button>
        </div>
      </form>

      <div className="settings-card">
        <h3>Subjects Management</h3>

        <div className="subject-add">
          <input placeholder="Enter Subject Name"
            value={newSubject}
            onChange={e => setNewSubject(e.target.value)} />
          <button onClick={addSubject}>Add Subject</button>
        </div>

        {subjects.map((subject, index) => (
          <div className="subject-row" key={index}>
            <span>{subject}</span>
            <button onClick={() => removeSubject(subject)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="settings-card">
        <h3>Admin Profile</h3>

        <label>Admin Name</label>
        <input value={admin.name}
          onChange={e => setAdmin({...admin, name: e.target.value})} />

        <label>Admin Email</label>
        <input type="email" value={admin.email}
          onChange={e => setAdmin({...admin, email: e.target.value})} />

        <button onClick={() => alert("Profile Updated Successfully!")}>
          Update Profile
        </button>
      </div>
    </div>
  );
}

export default Settings;
