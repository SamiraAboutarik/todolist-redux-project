import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todosReducer";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = e => {
    e.preventDefault();
    if (title.trim() === "") return;
    dispatch(addTodo(title));
    setTitle("");
  };

  return (
    <form className="d-flex gap-2 mb-3" onSubmit={handleSubmit}>
      <input
        className="form-control"
        placeholder="Add new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="btn btn-primary px-4">Add</button>
    </form>
  );
}
