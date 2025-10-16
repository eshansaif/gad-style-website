'use client'
import { differenceInSeconds, format, parseISO } from "date-fns";
import React, { useEffect, useState } from "react";

const calculateTimeLeft = (endDate: string) => {
  // These calculations MUST run only on the client
  const now = new Date();
  // Format to a consistent string, then parse back to a date for comparison
  // This is done to ensure 'now' doesn't change during the calculation block
  const formattedNow = format(now, "yyyy-MM-dd HH:mm:ss");
  const start = parseISO(formattedNow);
  const end = parseISO(endDate);

  const dfrncSec = differenceInSeconds(end, start);

  if (dfrncSec <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const dfrncDays = Math.floor(dfrncSec / 86400);
  const remainingSecsAfterDays = dfrncSec % 86400;

  const dfrncHours = Math.floor(remainingSecsAfterDays / 3600);
  const dfrncMin = Math.floor((remainingSecsAfterDays % 3600) / 60);
  const seconds = remainingSecsAfterDays % 60;

  return {
    days: dfrncDays,
    hours: dfrncHours,
    minutes: dfrncMin,
    seconds: seconds,
  };
};

type endDate = {endDate : string}

export default function Countdown({ endDate } : endDate) {

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  
  useEffect(() => {
    setTimeLeft(calculateTimeLeft(endDate))
  },[endDate])


  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0)
          return {
            ...prev,
            days: prev.days - 1,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center gap-4 my-6">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="bg-white/20 backdrop-blur-sm px-3 py-2 rounded-md"
        >
          <div className="text-xl font-bold">
            {value.toString().padStart(2, "0")}
          </div>
          <div className="text-xs uppercase">{unit}</div>
        </div>
      ))}
    </div>
  );
}
