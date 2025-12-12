import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setTodos(parsed);
      } catch (err) {
        console.error("Error parsing localStorage data:", err);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo) => setTodos([todo, ...todos]);
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));
  const editExistingTodo = (todo) => setEditTodo(todo);
  const updateTodo = (updatedTodo) => {
    setTodos(todos.map((t) => (t.id === updatedTodo.id ? updatedTodo : t)));
    setEditTodo(null);
  };
  const cancelEdit = () => setEditTodo(null);
  const toggleComplete = (id) =>
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-200 via-purple-100 to-pink-100 p-6">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-6 drop-shadow-lg animate-pulse">
          My Todo List
        </h1>

        <TodoForm
          addTodo={addTodo}
          editTodo={editTodo}
          updateTodo={updateTodo}
          cancelEdit={cancelEdit}
        />

        <div className="w-full mt-4">
          {todos.length === 0 ? (
            <p className="text-center text-gray-400 text-lg">No tasks yet!</p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                editTodo={editExistingTodo}
                toggleComplete={toggleComplete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
