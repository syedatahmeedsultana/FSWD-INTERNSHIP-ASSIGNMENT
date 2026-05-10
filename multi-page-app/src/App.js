import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Mood from "./pages/Mood";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav style={styles.nav}>
          <h2 style={styles.logo}>My App</h2>
          <div>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/mood" style={styles.link}>Mood</Link>
            <Link to="/tasks" style={styles.link}>Tasks</Link>
          </div>
        </nav>

        {/* Pages */}
        <div style={styles.container}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mood" element={<Mood />} />
            <Route path="/tasks" element={<Tasks />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#333",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  link: {
    marginLeft: "20px",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },
  container: {
    padding: "40px",
    textAlign: "center",
  },
};

export default App;