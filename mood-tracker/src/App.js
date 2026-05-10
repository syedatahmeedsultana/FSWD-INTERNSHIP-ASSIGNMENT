import React, { useState } from "react";

function App() {
  const [mood, setMood] = useState("😊");

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Mood Tracker</h1>

        <h2 style={styles.mood}>Your Mood</h2>
        <div style={styles.emoji}>{mood}</div>

        <div style={styles.buttons}>
          <button style={styles.btn} onClick={() => setMood("😊")}>
            Happy
          </button>
          <button style={styles.btn} onClick={() => setMood("😢")}>
            Sad
          </button>
          <button style={styles.btn} onClick={() => setMood("😡")}>
            Angry
          </button>
          <button style={styles.btn} onClick={() => setMood("😴")}>
            Sleepy
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    fontFamily: "Arial",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    width: "300px",
  },
  title: {
    marginBottom: "10px",
  },
  mood: {
    color: "#555",
  },
  emoji: {
    fontSize: "60px",
    margin: "20px 0",
  },
  buttons: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px",
  },
  btn: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#764ba2",
    color: "white",
    cursor: "pointer",
  },
};

export default App;