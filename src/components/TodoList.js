import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { list, filter } = useSelector(state => state.todos);

  const filtered = list.filter(todo => {
    if (filter === "Completed") return todo.completed;
    if (filter === "Not Completed") return !todo.completed;
    return true;
  });

  return (
    <div>
      {filtered.length === 0 && (
        <p className="text-center text-muted">No tasks found...</p>
      )}

      {filtered.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
