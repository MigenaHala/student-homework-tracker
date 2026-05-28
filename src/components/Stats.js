export default function Stats({ tasks }) {
  if (!tasks.length)
    return (
      <p className="footer">
        <em>Start adding some tasks to your homework tracker</em>
      </p>
    );

  const numTasks = tasks.length;
  const numCompleted = tasks.filter((task) => task.completed).length;
  const percentage = Math.round((numCompleted / numTasks) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got your homework done! Ready to go 🏫"
          : `You have ${numTasks} tasks on your homework tracker, and you already did ${numCompleted} (${percentage}%)`}
      </em>
    </footer>
  );
}
