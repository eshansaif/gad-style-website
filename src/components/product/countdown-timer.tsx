"use client"

import { useState, useEffect, memo } from "react"
import { MdElectricBolt } from "react-icons/md"

interface CountdownTimerProps {
  className?: string
  product: any // you can type it more strictly if needed
}

export const CountdownTimer = memo(function CountdownTimer({ className, product }: CountdownTimerProps) {
  // Get the active campaign for the product
  const activeCampaign = product?.data.campaigns?.find((c: any) => c.status === "active")

  // console.log(activeCampaign);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    if (!activeCampaign) return { hours: "00", minutes: "00", seconds: "00" }

    const now = new Date()
    const end = new Date(activeCampaign.end_at) // parse campaign end date
    const diff = end.getTime() - now.getTime()

    if (diff <= 0) return { hours: "00", minutes: "00", seconds: "00" }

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
  }, [activeCampaign]) // recalc if campaign changes

  if (!activeCampaign) return null // hide timer if no active campaign

  return (
    <div
      className={`bg-[linear-gradient(327deg,rgba(31,75,255,1)_0%,rgba(84,150,255,1)_75%,#00CEFC_100%)] text-white pl-3 pr-4 py-2 flex justify-between items-center text-sm font-medium mb-4 ${className}`}
    >
      <span className="font-bold italic tracking-wider flex items-center gap-1">
        <MdElectricBolt className="animate-pulse" size={18} /> {activeCampaign.name}
      </span>
      <div className="text-xs flex justify-center items-center gap-2">
        <p className="font-semibold text-sm">Ends in</p>{" "}
        <span className="bg-white rounded-xs text-black p-2">{timeLeft.hours}</span> :
        <span className="bg-white rounded-xs text-black p-2">{timeLeft.minutes}</span> :
        <span className="bg-white rounded-xs text-black p-2">{timeLeft.seconds}</span>
      </div>
    </div>
  )
})
