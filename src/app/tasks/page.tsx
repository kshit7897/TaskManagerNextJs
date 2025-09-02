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
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-50 p-6">
      <div className="w-full max-w-xl bg-white shadow-2xl rounded-3xl p-6">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          My Tasks
        </h1>

        {/* Add Task Form */}
        <form onSubmit={handleAdd} className="flex gap-3 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter new task..."
            className="flex-1 border border-gray-300 px-4 py-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-2xl hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                  className="w-5 h-5 text-blue-600 accent-blue-600 rounded"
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
                Delete
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="text-gray-400 mt-4 text-center">No tasks yet. Add one!</p>
        )}
      </div>
    </div>
  );
}
