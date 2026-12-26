"use client";

import React, { useEffect, useState } from "react";
import allIcon from "@/helpers/IconProvider";

const ZERO_TIME = { days: "00", hours: "00", minutes: "00", seconds: "00" };

const getDeadline = (hours, storageKey) => {
  if (typeof window === "undefined") return Date.now() + hours * 3600 * 1000;
  if (storageKey) {
    try {
      const stored = Number(window.sessionStorage.getItem(storageKey));
      if (stored > Date.now()) return stored;
      const deadline = Date.now() + hours * 3600 * 1000;
      window.sessionStorage.setItem(storageKey, String(deadline));
      return deadline;
    } catch {
      return Date.now() + hours * 3600 * 1000;
    }
  }
  return Date.now() + hours * 3600 * 1000;
};

const formatRemaining = (ms) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    days: String(Math.floor(totalSeconds / 86400)).padStart(2, "0"),
    hours: String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0"),
    minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0"),
    seconds: String(totalSeconds % 60).padStart(2, "0"),
  };
};

const Timer = ({ isCircle = false, timeofOffer = 1 }) => {
  const [time, setTime] = useState(ZERO_TIME);
  const hours = Number(timeofOffer) || 1;
  const storageKey = `exclusive.offer.${hours}h`;

  useEffect(() => {
    const deadline = getDeadline(hours, storageKey);
    const updateTime = () => setTime(formatRemaining(deadline - Date.now()));
    let interval = null;
    const start = setTimeout(() => {
      updateTime();
      interval = setInterval(updateTime, 1000);
    }, 0);
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [hours, storageKey]);

  const labels = ["Days", "Hours", "Minutes", "Seconds"];

  return (
    <div className="flex items-center gap-x-3 md:gap-x-5 pt-2 md:pt-12">
      {labels.map((label, idx) => {
        const value = Object.values(time)[idx];

        return (
          <div key={label} className="flex items-center gap-x-2 md:gap-x-3">
            <div
              className={`flex flex-col items-center justify-center ${
                isCircle ? "w-[80px] h-[80px] bg-white rounded-full shadow" : ""
              }`}
            >
              <span className="text-[11px] font-medium">{label}</span>
              <h1 className="text-[20px] md:text-[22px] font-bold leading-none">{value}</h1>
            </div>

            {label !== "Seconds" && (
              <span className="text-[#E07575]">{allIcon.threedots}</span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Timer;
