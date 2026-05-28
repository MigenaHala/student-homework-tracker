import { useState } from "react";
import Task from "./Task";

export default function CheckingTasks({ tasks, onDeleteTask, onToggleTask }) {
  const [sortBy, setSortBy] = useState("input");

  let sortedTasks;
  if (sortBy === "input") sortedTasks = tasks;
  if (sortBy === "description")
    sortedTasks = tasks
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortBy === "subject")
    sortedTasks = tasks
      .slice()
      .sort((a, b) => a.subject.localeCompare(b.subject));
  if (sortBy === "completed")
    sortedTasks = tasks
      .slice()
      .sort((a, b) => Number(a.completed) - Number(b.completed));

  return (
    <div className="list">
      <ul>
        {sortedTasks.map((task) => (
          <Task
            task={task}
            onDeleteTask={onDeleteTask}
            onToggleTask={onToggleTask}
            key={task.id}
          />
        ))}
      </ul>
      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="subject">Sort by subject</option>
          <option value="completed">Sort by completed</option>
        </select>
      </div>
    </div>
  );
}
