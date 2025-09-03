// app/page.tsx (Home Page)
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Error fetching tasks:", err));
  }, []);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  // recent tasks = last 3 tasks
  const recentTasks = tasks.slice(-3).reverse();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl p-8 transition hover:shadow-3xl">
        {/* Header */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-700 text-center mb-2">
          📝 Task Manager
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Stay Organized, Stay Productive
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-tr from-blue-100 to-blue-200 rounded-2xl p-6 text-center shadow hover:shadow-lg transition transform hover:scale-[1.03]">
            <h2 className="text-3xl font-extrabold text-blue-700">{total}</h2>
            <p className="text-gray-700 font-medium">Total Tasks</p>
          </div>
          <div className="bg-gradient-to-tr from-green-100 to-green-200 rounded-2xl p-6 text-center shadow hover:shadow-lg transition transform hover:scale-[1.03]">
            <h2 className="text-3xl font-extrabold text-green-700">{completed}</h2>
            <p className="text-gray-700 font-medium">Completed</p>
          </div>
          <div className="bg-gradient-to-tr from-red-100 to-red-200 rounded-2xl p-6 text-center shadow hover:shadow-lg transition transform hover:scale-[1.03]">
            <h2 className="text-3xl font-extrabold text-red-700">{pending}</h2>
            <p className="text-gray-700 font-medium">Pending</p>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold mb-4 text-gray-800">
            📌 Recent Tasks
          </h3>
          {recentTasks.length > 0 ? (
            <ul className="space-y-3">
              {recentTasks.map((task) => (
                <li
                  key={task.id}
                  className="p-4 bg-white/70 backdrop-blur-md rounded-xl shadow-sm flex justify-between items-center hover:shadow-md transition"
                >
                  <span className="font-medium text-gray-800">{task.title}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      task.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {task.completed ? "Done" : "Pending"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No recent tasks</p>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center">
          <Link href="/tasks">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 hover:shadow-xl transition transform hover:scale-105">
              View All Tasks
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
