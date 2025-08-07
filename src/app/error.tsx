'use client'

import { useState, useEffect, useRef } from 'react'

// Helper function to calculate time remaining
const calculateTimeLeft = (targetDate: Date) => {
  const difference = +targetDate - +new Date()
  let timeLeft = {}

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  } else {
    timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  return timeLeft
}

// Component for a single flip digit
interface FlipDigitProps {
  value: number
  label: string
  isSeconds?: boolean
}

const FlipDigit: React.FC<FlipDigitProps> = ({ value, label, isSeconds = false }) => {
  const [currentValue, setCurrentValue] = useState(value)
  const [previousValue, setPreviousValue] = useState(value)
  const [isFlipping, setIsFlipping] = useState(false)

  useEffect(() => {
    if (value !== currentValue) {
      setPreviousValue(currentValue)
      setIsFlipping(true)
      const timer = setTimeout(() => {
        setCurrentValue(value)
        setIsFlipping(false)
      }, 500) // Duration of the flip animation
      return () => clearTimeout(timer)
    }
  }, [value, currentValue])

  const displayValue = String(currentValue).padStart(2, '0')
  const displayPreviousValue = String(previousValue).padStart(2, '0')

  const baseClasses = `relative flex flex-col items-center justify-center rounded-lg overflow-hidden
                       ${isSeconds ? 'bg-white/10 text-gray-600' : 'bg-white/20 text-gray-800'}
                       backdrop-blur-sm border border-white/30 shadow-lg
                       min-w-[80px] sm:min-w-[100px] h-[100px] sm:h-[120px]`

  const digitClasses = `absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl font-bold tabular-nums`

  return (
    <div className={baseClasses}>
      <span className={`absolute top-2 text-xs uppercase font-semibold ${isSeconds ? 'text-gray-500' : 'text-gray-700'}`}>
        {label}
      </span>
      <div className="relative w-full h-full flex items-center justify-center perspective-1000">
        {/* Previous value (flips out) */}
        <div className={`${digitClasses} z-20 transition-all duration-500 ease-in-out
                         ${isFlipping ? 'rotate-x-90 opacity-0' : 'rotate-x-0 opacity-100'}`}>
          {displayPreviousValue}
        </div>
        {/* Current value (flips in) */}
        <div className={`${digitClasses} z-10 transition-all duration-500 ease-in-out
                         ${isFlipping ? 'rotate-x-0 opacity-100' : '-rotate-x-90 opacity-0'}`}>
          {displayValue}
        </div>
      </div>
    </div>
  )
}

export default function UnderConstructionPage() {
  // Set a target date in the future (e.g., 30 days from now)
  const targetDate = new Date()
  targetDate.setDate(targetDate.getDate() + 30) // Example: 30 days from now

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate))
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  const timeUnits = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds, isSeconds: true },
  ]

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 to-purple-200 p-4">
      {/* Background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-widest text-gray-600 opacity-70 mb-2">
          UNDER
        </h2>
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-extrabold uppercase text-blue-400 opacity-30 leading-none">
          CONSTRUCTION
        </h1>
      </div>

      {/* Laptop Illustration */}
      <div className="relative z-10 mb-16 mt-20 w-full max-w-2xl">
        {/* Laptop body */}
        <div className="relative mx-auto w-[90%] h-[300px] sm:h-[400px] bg-gray-200 rounded-t-xl shadow-2xl border-b-8 border-gray-300">
          {/* Screen */}
          <div className="absolute inset-x-4 inset-y-4 bg-gray-800 rounded-lg flex items-center justify-center p-4">
            {/* Screen content */}
            <div className="flex w-full h-full bg-white rounded-md overflow-hidden shadow-inner">
              {/* Traffic lights */}
              <div className="absolute top-2 left-3 flex space-x-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex flex-col md:flex-row w-full p-6 gap-6">
                {/* Left gradient box */}
                <div className="flex-shrink-0 w-full md:w-1/3 h-48 md:h-auto bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-md"></div>
                {/* Right text content */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{'<h1>{Title}</h1>'}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {'<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. nulla pariatur.</p>'}
                    </p>
                  </div>
                  <button className="mt-4 self-start px-6 py-2 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition-colors">
                    Button
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Laptop base */}
        <div className="mx-auto w-[95%] h-6 bg-gray-300 rounded-b-xl shadow-inner"></div>
      </div>

      {/* Countdown Timer */}
      <div className="z-10 flex flex-wrap justify-center gap-4">
        {timeUnits.map((unit) => (
          <FlipDigit
            key={unit.label}
            value={unit.value as number}
            label={unit.label}
            isSeconds={unit.isSeconds}
          />
        ))}
      </div>
    </div>
  )
}
