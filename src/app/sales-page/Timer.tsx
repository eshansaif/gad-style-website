
'use client'
import React, { useState } from 'react';

const Timer = () => {
     const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  })

  
  // Timer effect
  useState(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  })

    return (
        <div>
            <div className="flex items-center space-x-2 text-lg font-bold">
                  <span className="bg-white/20 md:px-2 md:py-1 md:text-base text-xs px-1 py-0.5 rounded">{String(timeLeft.hours).padStart(2, "0")}</span>
                  <span>:</span>
                  <span className="bg-white/20 md:px-2 md:py-1 md:text-base text-xs px-1 py-0.5 rounded">{String(timeLeft.minutes).padStart(2, "0")}</span>
                  <span>:</span>
                  <span className="bg-white/20 md:px-2 md:py-1 md:text-base text-xs px-1 py-0.5 rounded">{String(timeLeft.seconds).padStart(2, "0")}</span>
                </div>
        </div>
    );
};

export default Timer;