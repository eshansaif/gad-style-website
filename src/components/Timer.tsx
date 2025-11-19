'use client'

import { useEffect, useState } from "react";
import { FaRegClock } from "react-icons/fa";
import { MdElectricBolt } from "react-icons/md";

const Timer = ({data}) => {

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

function getTimeLeft() {
  if (!data?.end_at) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const targetDate = new Date(data.end_at.replace(" ", "T")); 
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }; // already expired
  }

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
}, [data]);


  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="bg-white text-black rounded-sm px-2 py-1 font-bold text-xs sm:text-sm text-center md:min-w-[45px] flex md:flex-col flex-row items-center">
      {value.toString().padStart(2, "0")}
      <span className="block text-[10px] sm:text-[11px] font-normal">{label}</span>
    </div>
  );

  return (
    <div className="bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] text-white py-4 px-4 sm:px-6 rounded-b-3xl shadow-md flex flex-col sm:flex-row items-center justify-between md:justify-center gap-3 sm:gap-6 w-full md:max-w-full max-w-3xl mx-auto my-4 md:my-0">
      <h2 className="text-lg sm:text-2xl font-bold flex items-center gap-1">
        <MdElectricBolt size={24} className="text-blue-300" /> 
        {data.name}
      </h2>

      <div className="flex items-center gap-2 flex-wrap justify-center">
        <FaRegClock className="text-white" />
        <span className="text-sm sm:text-base">Ends In:</span>
        <div className="flex items-center gap-1 sm:gap-2 ml-1">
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
