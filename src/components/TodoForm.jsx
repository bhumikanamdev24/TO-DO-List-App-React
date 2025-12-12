import React, { useState, useEffect } from "react";

const TodoForm = ({ addTodo, editTodo, updateTodo, cancelEdit }) => {
  const [task, setTask] = useState("");

  useEffect(() => {
    setTask(editTodo?.text || "");
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    if (editTodo) {
      updateTodo({ ...editTodo, text: task });
    } else {
      addTodo({ id: Date.now(), text: task, completed: false });
    }

    setTask("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 w-full">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a new task"
        className="flex-1 border-2 border-indigo-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-lg text-lg"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg text-lg font-semibold"
      >
        {editTodo ? "Update" : "Add"}
      </button>
      {editTodo && (
        <button
          type="button"
          onClick={cancelEdit}
          className="bg-gray-300 text-gray-800 px-4 py-3 rounded-xl hover:bg-gray-400 transition-all shadow-lg text-lg font-semibold"
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default TodoForm;
