
import React, { useState } from "react";

function Reports() {
  const [reportType, setReportType] = useState("Students");
  const [center, setCenter] = useState("All");
  const [search, setSearch] = useState("");

  const [records] = useState([
    { id: 1, name: "Rahul Kumar", type: "Students", center: "Patna", details: "10th Class" },
    { id: 2, name: "Priya Kumari", type: "Students", center: "Bihta", details: "9th Class" },
    { id: 3, name: "Ravi Kumar", type: "Teachers", center: "Patna", details: "Mathematics" },
    { id: 4, name: "Neha Kumari", type: "Teachers", center: "Bihta", details: "English" },
    { id: 5, name: "Rahul Kumar", type: "Attendance", center: "Patna", details: "Present" },
    { id: 6, name: "Priya Kumari", type: "Attendance", center: "Bihta", details: "Absent" },
    { id: 7, name: "Rahul Kumar", type: "Fees", center: "Patna", details: "Paid ₹3000" },
    { id: 8, name: "Priya Kumari", type: "Fees", center: "Bihta", details: "Paid ₹4000" },
    { id: 9, name: "Rahul Kumar", type: "Examinations", center: "Patna", details: "78% - Pass" },
    { id: 10, name: "Priya Kumari", type: "Examinations", center: "Bihta", details: "85% - Pass" }
  ]);

  const filteredRecords = records.filter(r =>
    r.type === reportType &&
    (center === "All" || r.center === center) &&
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = filteredRecords.length;

  return (
    <div className="reports-page">
      <h1>Reports Management</h1>
      <p>View and manage school reports</p>

      <div className="report-filters">
        <select
          value={reportType}
          onChange={e => setReportType(e.target.value)}
        >
          <option>Students</option>
          <option>Teachers</option>
          <option>Attendance</option>
          <option>Fees</option>
          <option>Examinations</option>
        </select>

        <select
          value={center}
          onChange={e => setCenter(e.target.value)}
        >
          <option value="All">All Centers</option>
          <option value="Patna">Patna</option>
          <option value="Bihta">Bihta</option>
        </select>

        <input
          placeholder="Search Name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="report-summary">
        <div>
          <h2>{total}</h2>
          <p>Total {reportType} Records</p>
        </div>

        <div>
          <h2>{filteredRecords.filter(r => r.center === "Patna").length}</h2>
          <p>Patna Records</p>
        </div>

        <div>
          <h2>{filteredRecords.filter(r => r.center === "Bihta").length}</h2>
          <p>Bihta Records</p>
        </div>
      </div>

      <div className="report-card">
        <h3>{reportType} Report</h3>

        <div className="report-table">
          <table>
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Center</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((r, index) => (
                <tr key={r.id}>
                  <td>{index + 1}</td>
                  <td>{r.name}</td>
                  <td>{r.center}</td>
                  <td>{r.details}</td>
                </tr>
              ))}

              {total === 0 && (
                <tr>
                  <td colSpan="4">No records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
