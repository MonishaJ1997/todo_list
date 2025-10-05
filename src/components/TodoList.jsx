// src/components/TodoList.jsx
import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, onToggle, onEdit, onDelete }) => {
  return (
    <div className="todo-list">
      {tasks.length === 0 ? (
        <p className="empty">No tasks yet!</p>
      ) : (
        tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;
