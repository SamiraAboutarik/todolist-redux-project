import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo, updateTodo } from "../redux/todosReducer";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleUpdate = () => {
    dispatch(updateTodo({ id: todo.id, title: newTitle }));
    setEdit(false);
  };

  return (
    <div className="p-3 bg-white shadow-sm mb-3 todo-card">

      <div className="d-flex justify-content-between align-items-center">
        
        {/* Toggle completed */}
        <div className="d-flex align-items-center gap-2">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
          />

          {edit ? (
            <input
              className="form-control"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          ) : (
            <span className={todo.completed ? "todo-completed" : ""}>
              {todo.title}
            </span>
          )}
        </div>

        <div className="d-flex gap-2">
          {edit ? (
            <button className="btn btn-success btn-sm" onClick={handleUpdate}>
              Save
            </button>
          ) : (
            <button className="btn btn-warning btn-sm" onClick={() => setEdit(true)}>
              Edit
            </button>
          )}

          <button
            className="btn btn-danger btn-sm"
            onClick={() => dispatch(deleteTodo(todo.id))}
          >
            Delete
          </button>
        </div>
      </div>

    </div>
  );
}
