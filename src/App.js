import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  return (
    <div className="app-wrapper d-flex justify-content-center align-items-start">

      <div className="app-card shadow-lg p-4 mt-5">

        <h2 className="text-center fw-bold mb-4 title-modern">
          📝  Todo List
        </h2>

        <TodoForm />
        <TodoFilter />
        <TodoList />

      </div>
    </div>
  );
}
