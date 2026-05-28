import { useState } from "react";

export default function Form({ onAddTask }) {
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("📐 Math");
  const [deadline, setDeadline] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const isPastDate = deadline && deadline < today;

  function handleSubmit(e) {
    e.preventDefault();
    if (!description.trim()) return;
    if (isPastDate) return;

    const newTask = {
      description,
      subject,
      completed: false,
      id: Date.now(),
      deadline,
    };

    onAddTask(newTask);
    setDescription("");
    setSubject("📐 Math");
    setDeadline("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What's your homework for today 😄?</h3>
      <select value={subject} onChange={(e) => setSubject(e.target.value)}>
        <option value="📐 Math">📐 Math</option>
        <option value="📖 English">📖 English</option>
        <option value="🔬 Science">🔬 Science</option>
        <option value="📜 History">📜 History</option>
        <option value="🎨 Art">🎨 Art</option>
        <option value="⚽ PE">⚽ PE</option>
        <option value="💻 IT">💻 IT</option>
        <option value="📌 Other">📌 Other</option>
      </select>
      <input
        type="text"
        placeholder="Task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button disabled={isPastDate}>Add</button>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <label style={{ marginRight: "0.5rem" }}>Due Date: </label>
          <input
            type="date"
            value={deadline}
            min={today}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
        {isPastDate && (
          <small className="date-warning">
            ⚠️ This date has already passed!
          </small>
        )}
      </div>
    </form>
  );
}
