"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // 今日の日付
  const today = new Date();
  const formattedDate = today.toLocaleDateString("ja-JP", {
    weekday: "long",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  // タイマー処理
  useEffect(() => {
    let timer: NodeJS.Timer;
    if (isRunning) {
      timer = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  // 秒数を 00:00 形式に変換
  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (totalSeconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-2xl font-bold mb-4 text-black dark:text-white">
        {formattedDate}
      </h1>

      <div className="text-4xl font-mono mb-6 text-black dark:text-white">
        {formatTime(seconds)}
      </div>

      <button
        onClick={() => setIsRunning(!isRunning)}
        className="px-6 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
      >
        {isRunning ? "停止" : "開始"}
      </button>

      <button
        onClick={() => setSeconds(0)}
        className="mt-2 px-6 py-2 rounded bg-gray-500 text-white hover:bg-gray-600"
      >
        リセット
      </button>
    </div>
  );
}
