import React from "react";

const TodoItem = ({ todo, deleteTodo, editTodo, toggleComplete }) => {
  return (
    <div
      className={`flex justify-between items-center p-4 mb-3 rounded-2xl shadow-lg transition-all duration-300 w-full
        ${todo.completed ? "bg-green-100 line-through text-gray-500" : "bg-white hover:bg-indigo-50"}
      `}
    >
      <span
        className="cursor-pointer flex-1 select-none text-lg"
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.text}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => editTodo(todo)}
          className="bg-yellow-400 px-4 py-2 rounded-xl hover:bg-yellow-500 transition-shadow shadow-md font-semibold"
        >
          Edit
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 px-4 py-2 rounded-xl hover:bg-red-600 transition-shadow shadow-md font-semibold"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
