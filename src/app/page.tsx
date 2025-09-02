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
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-2">
          📝 Task Manager
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Stay Organized, Stay Productive
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-100 rounded-xl p-4 text-center">
            <h2 className="text-2xl font-bold text-blue-700">{total}</h2>
            <p className="text-gray-600">Total Tasks</p>
          </div>
          <div className="bg-green-100 rounded-xl p-4 text-center">
            <h2 className="text-2xl font-bold text-green-700">{completed}</h2>
            <p className="text-gray-600">Completed</p>
          </div>
          <div className="bg-red-100 rounded-xl p-4 text-center">
            <h2 className="text-2xl font-bold text-red-700">{pending}</h2>
            <p className="text-gray-600">Pending</p>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">
            📌 Recent Tasks
          </h3>
          {recentTasks.length > 0 ? (
            <ul className="space-y-3">
              {recentTasks.map((task) => (
                <li
                  key={task.id}
                  className="p-3 bg-gray-50 rounded-lg shadow-sm flex justify-between"
                >
                  <span>{task.title}</span>
                  <span
                    className={
                      task.completed
                        ? "text-green-600 font-medium"
                        : "text-red-600 font-medium"
                    }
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
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              View All Tasks
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
