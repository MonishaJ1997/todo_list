// src/App.jsx
import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ConfirmModal from "./components/confirmModal";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./components/styles.css";

const App = () => {
  const [tasks, setTasks] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTask = (id, text) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text } : t)));
    setEditingTask(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setDeleteId(null);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "active") return !t.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>📝 Todo List</h1>
      <TodoForm
        onAdd={addTask}
        onUpdate={editTask}
        editingTask={editingTask}
      />
      <FilterButtons filter={filter} setFilter={setFilter} />
      <TodoList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onEdit={setEditingTask}
        onDelete={setDeleteId}
      />
      <ConfirmModal
        show={deleteId !== null}
        onConfirm={() => deleteTask(deleteId)}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default App;
