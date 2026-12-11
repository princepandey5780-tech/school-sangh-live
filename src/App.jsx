
import React from "react";
import "./App.css";

import Centers from "./pages/Centers";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Fees from "./pages/Fees";
import Examinations from "./pages/Examinations";
import Admissions from "./pages/Admissions";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import {
  LayoutDashboard,
  Building2,
  GraduationCap,
  Users,
  BookOpen,
  CalendarCheck,
  Wallet,
  ClipboardList,
  UserPlus,
  BarChart3,
  Settings as SettingsIcon,
  LogOut
} from "lucide-react";

function App() {
  const [activePage, setActivePage] = React.useState("dashboard");

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>🎓 School Sangh</h2>
        <p className="menu-title">MAIN MENU</p>

        <ul>
          <li
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </li>

          <li
            className={activePage === "centers" ? "active" : ""}
            onClick={() => setActivePage("centers")}
          >
            <Building2 size={19} />
            <span>School Centers</span>
          </li>

          <li
            className={activePage === "students" ? "active" : ""}
            onClick={() => setActivePage("students")}
          >
            <GraduationCap size={19} />
            <span>Students</span>
          </li>

          <li
            className={activePage === "teachers" ? "active" : ""}
            onClick={() => setActivePage("teachers")}
          >
            <Users size={19} />
            <span>Teachers</span>
          </li>

          <li
            className={activePage === "classes" ? "active" : ""}
            onClick={() => setActivePage("classes")}
          >
            <BookOpen size={19} />
            <span>Classes</span>
          </li>

          <li
            className={activePage === "attendance" ? "active" : ""}
            onClick={() => setActivePage("attendance")}
          >
            <CalendarCheck size={19} />
            <span>Attendance</span>
          </li>

          <li
            className={activePage === "fees" ? "active" : ""}
            onClick={() => setActivePage("fees")}
          >
            <Wallet size={19} />
            <span>Fees Management</span>
          </li>

          <li
            className={activePage === "examinations" ? "active" : ""}
            onClick={() => setActivePage("examinations")}
          >
            <ClipboardList size={19} />
            <span>Examinations</span>
          </li>

          <li
            className={activePage === "admissions" ? "active" : ""}
            onClick={() => setActivePage("admissions")}
          >
            <UserPlus size={19} />
            <span>Admissions</span>
          </li>

          <li
            className={activePage === "reports" ? "active" : ""}
            onClick={() => setActivePage("reports")}
          >
            <BarChart3 size={19} />
            <span>Reports</span>
          </li>

          <li
            className={activePage === "settings" ? "active" : ""}
            onClick={() => setActivePage("settings")}
          >
            <SettingsIcon size={19} />
            <span>Settings</span>
          </li>
        </ul>

       <button
  className="logout"
  onClick={() => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      setActivePage("dashboard");
      alert("Logout successful!");
    }
  }}
>
  <LogOut size={18} />
  Logout
</button>
      </aside>

      <main className="main-content">

        {activePage === "centers" ? (
          <Centers />
        ) : activePage === "students" ? (
          <Students />
        ) : activePage === "teachers" ? (
          <Teachers />
        ) : activePage === "classes" ? (
          <Classes />
        ) : activePage === "attendance" ? (
          <Attendance />
        ) : activePage === "fees" ? (
          <Fees />
        ) : activePage === "examinations" ? (
          <Examinations />
        ) : activePage === "admissions" ? (
          <Admissions />
        ) : activePage === "reports" ? (
          <Reports />
        ) : activePage === "settings" ? (
          <Settings />
        ) : (

          <>
            <header className="topbar">
              <div>
                <h2>Admin Dashboard</h2>
                <p>Welcome to School Sangh Management System</p>
              </div>

              <div className="admin-profile">
                <span>👤</span>
                <div>
                  <strong>Super Admin</strong>
                  <small>Administrator</small>
                </div>
              </div>
            </header>

            <h3 className="section-heading">Overview</h3>

            <div className="stats">
              <div className="stat-card">
                <span>🏫</span>
                <p>Total Centers</p>
                <h2>12</h2>
              </div>

              <div className="stat-card">
                <span>🎓</span>
                <p>Total Students</p>
                <h2>2,450</h2>
              </div>

              <div className="stat-card">
                <span>👨‍🏫</span>
                <p>Total Teachers</p>
                <h2>180</h2>
              </div>

              <div className="stat-card">
                <span>📝</span>
                <p>New Admissions</p>
                <h2>125</h2>
              </div>
            </div>

            <div className="welcome-card">
              <h2>Welcome to School Sangh!</h2>
              <p>
                Manage all your school centers, students,
                teachers and academic activities from one place.
              </p>
            </div>

            <h3 className="section-heading">Quick Actions</h3>

            <div className="quick-actions">
              <button onClick={() => setActivePage("centers")}>
                + Add Center
              </button>

              <button onClick={() => setActivePage("students")}>
                + Add Student
              </button>

              <button onClick={() => setActivePage("teachers")}>
                + Add Teacher
              </button>

              <button onClick={() => setActivePage("reports")}>
                View Reports
              </button>
            </div>
          </>

        )}

      </main>
    </div>
  );
}

export default App;
