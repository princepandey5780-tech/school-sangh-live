
import React, { useState } from "react";

function Fees() {
  const [fees, setFees] = useState([
    { id: 1, name: "Rahul Kumar", class: "10th", amount: 5000, paid: 3000 },
    { id: 2, name: "Priya Kumari", class: "9th", amount: 4000, paid: 4000 },
    { id: 3, name: "Aman Kumar", class: "10th", amount: 5000, paid: 2000 }
  ]);

  const [search, setSearch] = useState("");

  const filteredFees = fees.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = fees.reduce((sum, f) => sum + f.amount, 0);
  const paid = fees.reduce((sum, f) => sum + f.paid, 0);

  return (
    <div className="fees-page">
      <h1>Fees Management</h1>
      <p>Manage student fee records and payments</p>

      <div className="fees-cards">
        <div>Total Fees: ₹{total}</div>
        <div>Paid: ₹{paid}</div>
        <div>Pending: ₹{total - paid}</div>
      </div>

      <h3>Student Fee Records</h3>

      <input
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Total Fees</th>
            <th>Paid</th>
            <th>Pending</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredFees.map(f => (
            <tr key={f.id}>
              <td>{f.name}</td>
              <td>{f.class}</td>
              <td>₹{f.amount}</td>
              <td>₹{f.paid}</td>
              <td>₹{f.amount - f.paid}</td>
              <td>
                <button
                  disabled={f.paid >= f.amount}
                  onClick={() => setFees(fees.map(item =>
                    item.id === f.id
                      ? { ...item, paid: Math.min(item.amount, item.paid + 500) }
                      : item
                  ))}
                >
                  Pay ₹500
                </button>
              </td>
            </tr>
          ))}

          {filteredFees.length === 0 && (
            <tr>
              <td colSpan="6">No student found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Fees;
