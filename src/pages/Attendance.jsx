
import React, { useState } from "react";

function Attendance() {
const [selectedCenter, setSelectedCenter] = useState("All");
  const [students, setStudents] = useState([
  { id: 1, name: "Rahul Kumar", roll: "101", center: "School Sangh Patna", status: "Present" },
{ id: 2, name: "Priya Kumari", roll: "102", center: "School Sangh Bihta", status: "Absent" },
{ id: 3, name: "Aman Kumar", roll: "103", center: "School Sangh Patna", status: "Present" }
    ]);

  const filteredStudents = students.filter(student =>
    selectedCenter === "All" || student.center === selectedCenter
  );

  return (
  <div className="attendance-page">
    <h1>Attendance Management</h1>
    <p>Manage daily student attendance</p>

    <div className="attendance-cards">
      <div>Total Students: {filteredStudents.length}</div>

      <div>
        Present: {filteredStudents.filter(s => s.status === "Present").length}
      </div>

      <div>
        Absent: {filteredStudents.filter(s => s.status === "Absent").length}
      </div>
    </div>
<div className="attendance-filters">
    <div>
  <label>Select Center</label>
  <select
  value={selectedCenter}
  onChange={(e) => setSelectedCenter(e.target.value)}
>
  <option value="All">All Centers</option>
  <option value="School Sangh Patna">School Sangh Patna</option>
  <option value="School Sangh Bihta">School Sangh Bihta</option>
</select>
</div>
  <div>
    <label>Select Date</label>
    <input type="date" />
  </div>

  <div>
    <label>Select Class</label>
    <select>
      <option>10th</option>
      <option>9th</option>
      <option>8th</option>
    </select>
  </div>

  <div>
    <label>Select Section</label>
    <select>
      <option>A</option>
      <option>B</option>
      <option>C</option>
    </select>
  </div>
</div>
<button
  className="save-attendance"
  onClick={() => alert("Attendance Saved Successfully!")}
>
  Save Attendance
</button>
      <h3>Student Attendance</h3>

      <table>
        <thead>
          <tr>
           <th>Roll No.</th>
<th>Student Name</th>
<th>Center</th>
<th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students
  .filter(student =>
    selectedCenter === "All" ||
    student.center === selectedCenter
  )
  .map(student => (
            <tr key={student.id}>
              <td>{student.roll}</td>
              <td>{student.name}</td>
              <td>
  <button onClick={() => {
    setStudents(students.map(s =>
      s.id === student.id ? { ...s, status: "Present" } : s
    ));
  }}><span className={student.status === "Present" ? "present-badge" : "absent-badge"}>
  {student.status}
</span>
    Present
  </button>

  <button onClick={() => {
    setStudents(students.map(s =>
      s.id === student.id ? { ...s, status: "Absent" } : s
    ));
  }}>
    Absent
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;

