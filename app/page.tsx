"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const minutes = Math.floor(seconds / 60);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Study Timer</h1>

      <p className="text-xl">
        今日の勉強時間：{minutes}分
      </p>

      <button
        onClick={() => setIsRunning(!isRunning)}
        className={`px-6 py-3 rounded text-white ${
          isRunning ? "bg-red-600" : "bg-blue-600"
        }`}
      >
        {isRunning ? "停止" : "勉強を始める"}
      </button>
    </div>
  );
}