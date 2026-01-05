import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [dark, setDark] = useState(false);

  const addHandler = () => {
    if (input.trim() === "") return;

    setTodos([
      { id: Date.now(), text: input },
      ...todos,
    ]);
    setInput("");
  };

  const removeHandler = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className={`page ${dark ? "dark-bg" : "light-bg"}`}>
      <div className={`container ${dark ? "dark-card" : ""}`}>
        <header>
          <h1>Todo App</h1>
          <button onClick={() => setDark(!dark)}>
            {dark ? "Light " : "Dark "}
          </button>
        </header>

        <div className="add-section">
          <input
            type="text"
            placeholder="Write your task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addHandler}>+</button>
        </div>

        <div className="todo-list">
          {todos.length === 0 && (
            <p className="empty">No Todos</p>
          )}

          {todos.map(todo => (
            <div className="todo-item" key={todo.id}>
              <span>{todo.text}</span>
              <button onClick={() => removeHandler(todo.id)}>
                detele 
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
