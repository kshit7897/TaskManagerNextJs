"use client";

import { useState, useEffect } from "react";
import { getTasks, addTask, deleteTask, toggleTask } from "@/lib/utils";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    getTasks().then(setTasks).catch(console.error);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const task = await addTask(newTask);
    setTasks((prev) => [...prev, task]);
    setNewTask("");
  };

  const handleToggle = async (task: Task) => {
    const updated = await toggleTask(task.id, !task.completed);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-blue-100 via-white to-blue-50 p-4 sm:p-6">
      <div className="w-full max-w-xl backdrop-blur-xl bg-white/80 shadow-2xl rounded-3xl p-6 transition hover:shadow-3xl">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-6 text-center">
          My Tasks ✅
        </h1>

        {/* Add Task Form */}
        <form
          onSubmit={handleAdd}
          className="flex flex-col sm:flex-row gap-3 mb-6 items-stretch sm:items-center sticky top-0 bg-white/50 backdrop-blur-md p-3 rounded-2xl shadow-sm"
        >
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter new task..."
            className="flex-1 border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition w-full sm:w-auto"
          >
            ➕ Add
          </button>
        </form>

        {/* Task List */}
        <ul className="space-y-3 mt-4">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-white/80 px-4 py-3 rounded-2xl shadow hover:shadow-lg transition-transform hover:scale-[1.01]"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                  className="w-5 h-5 accent-blue-600 cursor-pointer transform transition-transform duration-200 hover:scale-110"
                />
                <span
                  className={`text-gray-800 font-medium ${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.title}
                </span>
              </div>
              <button
                onClick={() => handleDelete(task.id)}
                className="text-red-600 hover:text-red-800 font-semibold transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="text-gray-400 mt-6 text-center text-lg">
            🚀 No tasks yet. Add your first one!
          </p>
        )}
      </div>
    </div>
  );
}
