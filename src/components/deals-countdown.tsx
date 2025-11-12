"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { differenceInMinutes, format, parseISO } from "date-fns";

type FlashDealProps = {
  image: string;
  title: string;
  endDate: string;
  url: string;
};

const calculateTimeLeft = (endDate: string) => {
  try {
    const now = new Date();
    const end = parseISO(endDate);

    if (isNaN(end.getTime())) {
      // Return zeros if invalid date
      return { days: 0, hours: 0, minutes: 0 };
    }

    const dfrncMinTotal = differenceInMinutes(end, now);
    const dfrncDays = Math.floor(dfrncMinTotal / 1440);
    const remainingMinsAfterDays = dfrncMinTotal % 1440;

    const dfrncHours = Math.floor(remainingMinsAfterDays / 60);
    const dfrncMin = Math.floor(remainingMinsAfterDays % 60);

    return { days: dfrncDays, hours: dfrncHours, minutes: dfrncMin };
  } catch {
    return { days: 0, hours: 0, minutes: 0 };
  }
};
export default function DealsCountdown({
  title,
  url,
  image,
  endDate,
}: FlashDealProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(endDate));
  }, [endDate]);

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     setTimeLeft((prev) => {
  //       if (prev.days <= 0 && prev.hours <= 0 && prev.minutes <= 0) {
  //         clearInterval(timer);
  //         return prev;
  //       }
  //       if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1 };
  //       if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59 };
  //       if (prev.days > 0)
  //         return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 };
  //       return prev;
  //     });
  //   }, 60000);

  //   return () => clearInterval(timer);
  // }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.days <= 0 && prev.hours <= 0 && prev.minutes <= 0) {
          clearInterval(timer);
          return prev;
        }

        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 };
        }

        if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 };
        }

        if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59 };
        }

        return prev;
      });
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full lg:w-64 flex-shrink-0 bg-cover">
      {/* Mobile Layout - Horizontal */}
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="lg:hidden rounded-xl p-3 text-white shadow-lg mb-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-lg font-bold mb-1">{title}</h2>
            <p className="text-xs opacity-90">Ends In</p>
          </div>
          <div className="flex items-center gap-1">
            <div className="bg-white bg-opacity-20 rounded-md px-2 py-1 text-center min-w-[35px]">
              <div className="text-[#fc3450] text-sm font-bold">
                {timeLeft.days.toString().padStart(2, "0")}
              </div>
              <div className="text-xs text-[#fc3450] opacity-75">D</div>
            </div>
            <div className="text-[#fc3450] text-sm font-bold">:</div>
            <div className="bg-white bg-opacity-20 rounded-md px-2 py-1 text-center min-w-[35px]">
              <div className="text-[#fc3450] text-sm font-bold">
                {timeLeft.hours.toString().padStart(2, "0")}
              </div>
              <div className="text-xs text-[#fc3450] opacity-75">H</div>
            </div>
            <div className="text-[#fc3450] text-sm font-bold">:</div>
            <div className="bg-white bg-opacity-20 rounded-md px-2 py-1 text-center min-w-[35px]">
              <div className="text-[#fc3450] text-sm font-bold">
                {timeLeft.minutes.toString().padStart(2, "0")}
              </div>
              <div className="text-xs text-[#fc3450] opacity-75">M</div>
            </div>
          </div>
          <Link href="/flash-deals">
            <button className="bg-white text-[#fc3450] hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 hover:scale-105 ml-3 text-xs px-3 py-1 cursor-pointer">
              View All
            </button>
          </Link>
        </div>
      </div>

      {/* Desktop Layout - Vertical */}
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="hidden lg:flex rounded-2xl p-4 sm:p-6 text-white h-full min-h-[180px] sm:min-h-[200px] w-fit  flex-col justify-between shadow-lg"
      >
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            {title}
          </h2>
          <div className="mb-4 sm:mb-6">
            <p className="text-sm opacity-90 mb-2 sm:mb-3">Ends In</p>
            <div className="flex gap-1 sm:gap-2">
              <div className="bg-white bg-opacity-20 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-center min-w-[40px] sm:min-w-[50px]">
                <div className="text-[#fc3450] text-base sm:text-lg font-bold">
                  {timeLeft.days.toString().padStart(2, "0")}
                </div>
              </div>
              <div className="flex items-center text-white text-base sm:text-lg font-bold">
                :
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-center min-w-[40px] sm:min-w-[50px]">
                <div className="text-[#fc3450] text-base sm:text-lg font-bold">
                  {timeLeft.hours.toString().padStart(2, "0")}
                </div>
              </div>
              <div className="flex items-center text-white text-base sm:text-lg font-bold">
                :
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-center min-w-[40px] sm:min-w-[50px]">
                <div className="text-[#fc3450] text-base sm:text-lg font-bold">
                  {timeLeft.minutes.toString().padStart(2, "0")}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Link
          href={url}
          className="bg-white text-[#fc3450] hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 hover:scale-105 cursor-pointer px-3 py-1.5 flex justify-center items-center"
        >
          View All →
        </Link>
      </div>
    </div>
  );
}
