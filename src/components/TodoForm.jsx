// src/components/TodoForm.jsx
import React, { useState, useEffect } from "react";

const TodoForm = ({ onAdd, onUpdate, editingTask }) => {
  const [task, setTask] = useState("");

  useEffect(() => {
    if (editingTask) setTask(editingTask.text);
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return alert("Please enter a task!");
    if (editingTask) {
      onUpdate(editingTask.id, task);
    } else {
      onAdd(task);
    }
    setTask("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="submit">{editingTask ? "Update" : "Add"}</button>
    </form>
  );
};

export default TodoForm;
