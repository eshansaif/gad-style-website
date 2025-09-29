"use client";
import { useEffect, useState } from "react";

export default function CountdownSection() {
  const calculateTimeLeft = () => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2); // set 2 days later
    targetDate.setHours(targetDate.getHours() + 22);
    targetDate.setMinutes(targetDate.getMinutes() + 27);
    targetDate.setSeconds(targetDate.getSeconds() + 11);

    const difference = +targetDate - +new Date();
    let timeLeft: any = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sticky z-[999] top-0 w-full py-2.5 bg-gradient-to-r from-gray-800 via-blue-700 to-cyan-500 text-white">
      <div className="flex justify-center items-center space-x-6 text-xl md:text-2xl font-semibold">
        <span className="text-xl bangla">অফারের শেষ হতে বাকি: </span>
        <div className="flex space-x-2 text-sm font-medium">
          <div>{String(timeLeft.days).padStart(2, "0")} <span className="text-[10px]">DAYS</span></div>
          <div>:</div>
          <div>{String(timeLeft.hours).padStart(2, "0")} <span className="text-[10px]">HRS</span></div>
          <div>:</div>
          <div>{String(timeLeft.minutes).padStart(2, "0")} <span className="text-[10px]">MINS</span></div>
          <div>:</div>
          <div>{String(timeLeft.seconds).padStart(2, "0")} <span className="text-[10px]">SECS</span></div>
        </div>
      </div>
    </div>
  );
}
