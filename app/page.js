"use client";

import { useState } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // افزودن تسک جدید
  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = { text: task, done: false }; // هر تسک شامل متن و وضعیت انجام
    setTasks([...tasks, newTask]);
    setTask("");
  };

  // تغییر وضعیت انجام/انجام‌نشده
  const toggleDone = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  // حذف تسک
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // ثبت با Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-200">
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md p-6">
        {/* عنوان */}
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          📝 لیست کارها
        </h1>

        {/* ورودی */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="بنویس چی می‌خوای انجام بدی..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700 placeholder-gray-400 shadow-sm"
          />
          <button
            onClick={addTask}
            className="px-5 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 shadow transition duration-300"
          >
            افزودن
          </button>
        </div>

        <div className="border-t border-gray-200 mb-4"></div>

        {/* لیست تسک‌ها */}
        <ul className="space-y-3">
          {tasks.length === 0 ? (
            <li className="text-gray-400 text-center">
              هنوز کاری اضافه نکردی 😴
            </li>
          ) : (
            tasks.map((t, index) => (
              <li
                key={index}
                className={`flex items-center justify-between px-4 py-3 rounded-xl shadow-sm hover:shadow-md transition duration-300 ${
                  t.done ? "bg-green-50" : "bg-blue-50"
                }`}
              >
                <div
                  onClick={() => toggleDone(index)}
                  className="flex items-center gap-3 cursor-pointer select-none"
                >
                  <span
                    className={`w-6 h-6 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      t.done
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-400"
                    }`}
                  >
                    {t.done ? "✓" : ""}
                  </span>
                  <span
                    className={`text-gray-800 font-medium transition-all duration-300 ${
                      t.done ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {t.text}
                  </span>
                </div>

                <button
                  onClick={() => deleteTask(index)}
                  className="text-red-500 hover:text-red-700 font-bold text-lg"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
