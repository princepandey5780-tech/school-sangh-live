
import React, { useState } from "react";

function Examinations() {
  const [exams, setExams] = useState([
    {
      id: 1,
      name: "Half Yearly Exam",
      className: "10th",
      subject: "Mathematics",
      date: "2026-12-15",
      student: "Rahul Kumar",
      maxMarks: 100,
      marks: 78
    },
    {
      id: 2,
      name: "Annual Exam",
      className: "9th",
      subject: "English",
      date: "2026-12-20",
      student: "Priya Kumari",
      maxMarks: 100,
      marks: 85
    }
  ]);

  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    className: "10th",
    subject: "",
    date: "",
    student: "",
    maxMarks: 100,
    marks: ""
  });

  const addExam = (e) => {
    e.preventDefault();

    if (Number(form.marks) > Number(form.maxMarks)) {
      alert("Marks cannot be greater than Maximum Marks");
      return;
    }

    setExams([...exams, {
      ...form,
      id: Date.now(),
      maxMarks: Number(form.maxMarks),
      marks: Number(form.marks)
    }]);

    setForm({
      name: "",
      className: "10th",
      subject: "",
      date: "",
      student: "",
      maxMarks: 100,
      marks: ""
    });
  };

  const deleteExam = (id) => {
    setExams(exams.filter(exam => exam.id !== id));
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 40) return "D";
    return "F";
  };

  const filteredExams = exams.filter(exam =>
    exam.name.toLowerCase().includes(search.toLowerCase()) ||
    exam.student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="exam-page">
      <h1>Examinations</h1>
      <p>Manage exams, marks and student results</p>

      <div className="exam-card">
        <h3>Add Examination Result</h3>

        <form onSubmit={addExam} className="exam-form">
          <input
            placeholder="Exam Name"
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            required
          />

          <select
            value={form.className}
            onChange={e => setForm({...form, className: e.target.value})}
          >
            <option>10th</option>
            <option>9th</option>
            <option>8th</option>
            <option>7th</option>
          </select>

          <input
            placeholder="Subject"
            value={form.subject}
            onChange={e => setForm({...form, subject: e.target.value})}
            required
          />

          <input
            type="date"
            value={form.date}
            onChange={e => setForm({...form, date: e.target.value})}
            required
          />

          <input
            placeholder="Student Name"
            value={form.student}
            onChange={e => setForm({...form, student: e.target.value})}
            required
          />

          <input
            type="number"
            placeholder="Maximum Marks"
            min="1"
            value={form.maxMarks}
            onChange={e => setForm({...form, maxMarks: e.target.value})}
            required
          />

          <input
            type="number"
            placeholder="Obtained Marks"
            min="0"
            value={form.marks}
            onChange={e => setForm({...form, marks: e.target.value})}
            required
          />

          <button type="submit">Add Result</button>
        </form>
      </div>

      <div className="exam-card">
        <h3>Student Results</h3>

        <input
          className="exam-search"
          placeholder="Search exam or student..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="exam-table">
          <table>
            <thead>
              <tr>
                <th>Exam</th>
                <th>Student</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Marks</th>
                <th>Percentage</th>
                <th>Grade</th>
                <th>Result</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredExams.map(exam => {
                const percentage =
                  (exam.marks / exam.maxMarks) * 100;

                return (
                  <tr key={exam.id}>
                    <td>{exam.name}</td>
                    <td>{exam.student}</td>
                    <td>{exam.className}</td>
                    <td>{exam.subject}</td>
                    <td>{exam.marks}/{exam.maxMarks}</td>
                    <td>{percentage.toFixed(1)}%</td>
                    <td>{getGrade(percentage)}</td>
                    <td>
                      <span className={
                        percentage >= 40 ? "exam-pass" : "exam-fail"
                      }>
                        {percentage >= 40 ? "Pass" : "Fail"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="exam-delete"
                        onClick={() => deleteExam(exam.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredExams.length === 0 && (
                <tr>
                  <td colSpan="9">No result found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Examinations;
