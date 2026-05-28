import { useState } from "react";
import Form from "./Form";
import CheckingTasks from "./CheckingTasks";
import Stats from "./Stats";

export default function App() {
  const [tasks, setTasks] = useState([]);

  function handleAddTask(task) {
    setTasks((tasks) => [...tasks, task]);
  }
  function handleDeleteTask(id) {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  }
  function handleToggleTask(id) {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  return (
    <div className="app">
      <h1>📚 Student Homework Tracker</h1>
      <Form onAddTask={handleAddTask} />
      <CheckingTasks
        tasks={tasks}
        onDeleteTask={handleDeleteTask}
        onToggleTask={handleToggleTask}
      />
      <Stats tasks={tasks} />
    </div>
  );
}
