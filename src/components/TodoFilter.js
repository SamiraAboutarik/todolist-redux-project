import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/todosReducer";

export default function TodoFilter() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.todos.filter);

  const filters = ["All", "Completed", "Not Completed"];

  return (
    <div className="d-flex justify-content-center gap-2 mb-4">
      {filters.map(f => (
        <button
          key={f}
          className={`btn filter-btn ${
            filter === f ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => dispatch(setFilter(f))}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
