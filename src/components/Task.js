export default function Task({ task, onDeleteTask, onToggleTask }) {
  const daysLeft = task.deadline
    ? Math.ceil((new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  const isOverdue = daysLeft !== null && daysLeft < 0 && !task.completed;

  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
      />
      <span className="subject-badge">{task.subject}</span>
      <span style={task.completed ? { textDecoration: "line-through" } : {}}>
        {task.description}
      </span>
      {task.deadline && (
        <small
          style={{
            display: "block",
            color: isOverdue
              ? "#e53e3e"
              : daysLeft <= 2 && !task.completed
                ? "orange"
                : "#e5771f",
            fontWeight: isOverdue ? "700" : "400",
          }}
        >
          {isOverdue
            ? `❌ Overdue by ${Math.abs(daysLeft)} day(s)!`
            : daysLeft === 0
              ? "⚠️ Due today!"
              : `Due: ${new Date(task.deadline).toLocaleDateString()}`}
        </small>
      )}
      <button onClick={() => onDeleteTask(task.id)}>❌</button>
    </li>
  );
}
