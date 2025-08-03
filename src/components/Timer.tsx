'use client'

import { useEffect, useState } from "react";
import { FaBolt, FaRegClock } from "react-icons/fa";
import { MdElectricBolt } from "react-icons/md";

const Timer = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7); // 7 days from now
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="bg-white text-black rounded-md px-2 py-1 font-bold text-sm text-center">
      {value.toString().padStart(2, "0")}
      <span className="text-[10px] ml-1">{label}</span>
    </div>
  );

  return (
    <div className="bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] flex items-center justify-center text-white py-5 rounded-xs shadow-md px-4">
     
      <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-1">
        Fla<MdElectricBolt size={25} className="text-blue-300" />h
       
        Deals
      </h2>

      <div className="flex items-center gap-2 ml-4">
        <FaRegClock className="text-white" />
        <span className="text-sm sm:text-base">Ends In</span>
        <div className="flex items-center gap-1 sm:gap-2 ml-2">
          <TimeBox value={timeLeft.days} label="D" />
          <span>:</span>
          <TimeBox value={timeLeft.hours} label="H" />
          <span>:</span>
          <TimeBox value={timeLeft.minutes} label="M" />
          <span>:</span>
          <TimeBox value={timeLeft.seconds} label="S" />
        </div>
      </div>

    
    </div>
  );
};

export default Timer;
