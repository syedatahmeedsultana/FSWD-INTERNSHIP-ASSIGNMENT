import React, { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update Task
  const addTask = () => {
    if (input === "") {
      setError("Please enter a task!");
      return;
    }

    if (editIndex !== null) {
      // Update existing task
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = input;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      // Add new task
      setTasks([...tasks, input]);
    }

    setInput("");
    setError("");
  };

  // Delete Task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Edit Task
  const editTask = (index) => {
    setInput(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📝 Task Manager</h1>

      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addTask()}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addBtn}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <ul style={styles.list}>
        {tasks.map((task, index) => (
          <li key={index} style={styles.listItem}>
            {task}
            <div>
              <button
                onClick={() => editTask(index)}
                style={styles.editBtn}
              >
                ✏️
              </button>
              <button
                onClick={() => deleteTask(index)}
                style={styles.deleteBtn}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial",
  },
  heading: {
    color: "#333",
  },
  inputBox: {
    marginBottom: "10px",
  },
  input: {
    padding: "10px",
    width: "220px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  addBtn: {
    padding: "10px 15px",
    marginLeft: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  editBtn: {
    background: "#ffa500",
    color: "white",
    border: "none",
    padding: "5px 8px",
    marginRight: "5px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  error: {
    color: "red",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    background: "#f2f2f2",
    margin: "10px auto",
    padding: "10px",
    width: "280px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};

export default App;