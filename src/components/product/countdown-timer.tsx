"use client"

import { useState, useEffect, memo } from "react"
import { MdElectricBolt } from "react-icons/md"

interface CountdownTimerProps {
  className?: string
}

export const CountdownTimer = memo(function CountdownTimer({ className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const now = new Date()
    const end = new Date()
    end.setHours(now.getHours() + 13, now.getMinutes() + 24, now.getSeconds() + 18)
    const diff = end.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className={`bg-[linear-gradient(327deg,rgba(31,75,255,1)_0%,rgba(84,150,255,1)_75%,#00CEFC_100%)] text-white pl-3 pr-4 py-2 flex justify-between items-center text-sm font-medium mb-4 ${className}`}
    >
      <span className="font-bold italic tracking-wider flex items-center gap-1"><MdElectricBolt className="animate-pulse" size={18}></MdElectricBolt> SuperDeals</span>
      <div className="text-xs flex justify-center items-center gap-2">
       <p className="font-semibold text-sm">Ends in</p> <span className="bg-white rounded-xs text-black p-2">{timeLeft.hours} </span> :
       <span className="bg-white rounded-xs text-black p-2">{timeLeft.minutes} </span> :
       <span className="bg-white rounded-xs text-black p-2">{timeLeft.seconds}</span>
      </div>
    </div>
  )
})
