"use client";

import { useState, useEffect } from "react";

const SALE_END = new Date("2026-04-26T00:00:00");

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

const UNITS: { label: string; key: keyof TimeLeft }[] = [
  { label: "Days", key: "days" },
  { label: "Hours", key: "hours" },
  { label: "Minutes", key: "minutes" },
  { label: "Seconds", key: "seconds" },
];

export default function CountdownTimer() {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(SALE_END));
    const id = setInterval(() => setTime(getTimeLeft(SALE_END)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-end gap-1">
      {UNITS.map(({ label, key }, index) => (
        <div key={label} className="flex items-end gap-1">
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold text-black mb-1">{label}</span>
            <span className="text-[28px] font-bold leading-none tabular-nums">
              {time ? pad(time[key]) : "00"}
            </span>
          </div>
          {index < 3 && (
            <span className="text-primary text-2xl font-bold leading-none mb-0.5 mx-1">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
