import React, { useState, useEffect } from "react";

// Mock teacher uploads
const teacherTasks = [
  { id: "t1", text: "Math Assignment 1", deadline: "2025-09-05" },
  { id: "t2", text: "Science Project Research", deadline: "2025-09-10" },
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [streak, setStreak] = useState(0);

  // Load from storage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
    const savedStreak = localStorage.getItem("streak");
    if (savedStreak) setStreak(parseInt(savedStreak));
  }, []);

  // Save to storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("streak", streak);
  }, [tasks, streak]);

  // Load teacher tasks automatically
  useEffect(() => {
    teacherTasks.forEach((tt) => {
      if (!tasks.find((t) => t.id === tt.id)) {
        setTasks((prev) => [...prev, { ...tt, done: false }]);
      }
    });
    // eslint-disable-next-line
  }, []);

  const addTask = () => {
    if (!newTask || !deadline) return;
    const task = { id: Date.now(), text: newTask, deadline, done: false };
    setTasks([...tasks, task]);
    setNewTask("");
    setDeadline("");
  };

  const toggleDone = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setTasks(updated);
    if (updated.find((t) => t.id === id && t.done)) {
      setStreak(streak + 1);
    }
  };

  const progress =
    tasks.length > 0
      ? Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
      : 0;

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>📘 Student Task Manager</h1>
      <p>
        Track assignments, stay motivated, and collaborate with classmates on
        group projects!
      </p>

      {/* Add new task */}
      <input
        placeholder="New assignment"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button onClick={addTask}>➕ Add Task</button>

      {/* Progress + Streak */}
      <div style={{ marginTop: "20px" }}>
        <p>Progress: {progress}%</p>
        <div
          style={{
            height: "20px",
            width: "100%",
            background: "#ddd",
            borderRadius: "5px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "green",
            }}
          ></div>
        </div>
        <p>🔥 Streak: {streak} tasks completed</p>
      </div>

      {/* Task list */}
      <h2 style={{ marginTop: "20px" }}>Assignments</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleDone(t.id)}
              />
              <span style={{ textDecoration: t.done ? "line-through" : "" }}>
                {t.text} (due {t.deadline})
              </span>
            </label>
          </li>
        ))}
      </ul>

      {/* Calendar simulation */}
      <h2 style={{ marginTop: "20px" }}>📅 Group Calendar</h2>
      <table
        border="1"
        style={{ borderCollapse: "collapse", marginTop: "10px" }}
      >
        <thead>
          <tr>
            <th>Task</th>
            <th>Deadline</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.text}</td>
              <td>{t.deadline}</td>
              <td>{t.done ? "✅ Done" : "⏳ Pending"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
