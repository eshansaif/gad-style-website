"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function MaintenancePage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 9,
    hours: 23,
    minutes: 59,
    seconds: 43,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const codeText = `<h1>Title</h1>
Lorem ipsum dolor
sit amet, consectetur
adipiscing elit, sed do
eiusmod tempor
incididunt ut labore`

  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < codeText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + codeText[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, codeText])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-100 to-blue-100 flex flex-col items-center justify-center px-4 relative">
      {/* Header Text */}
      <motion.div
        className="text-center mb-8 absolute top-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-2xl md:text-3xl font-light text-blue-600 tracking-[0.3em] mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          U N D E R
        </motion.h1>
        <motion.h2
          className="text-6xl md:text-8xl lg:text-9xl font-black text-blue-300/40 tracking-tighter ostad"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          CONSTRUCTION
        </motion.h2>
      </motion.div>

      {/* Laptop Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="mb-12"
      >
        <div className="relative">
          

          {/* Laptop Screen */}
          <div className="w-96 h-64 bg-gray-800 rounded-t-2xl shadow-2xl relative -mb-6 mx-auto">
            {/* Browser Header */}
            <div className="h-8 bg-gray-700 rounded-t-2xl flex items-center px-4 gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>

            {/* Browser Content */}
            <div className="h-56 bg-white flex">
              {/* Orange Rectangle */}
              <motion.div
                className="w-32 h-32 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] m-4 rounded-lg shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 2 }}
                whileHover={{ scale: 1.05 }}
              />

              {/* Code Text Area */}
              <div className="flex-1 p-4 font-mono text-xs text-gray-700 leading-relaxed">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
                  <pre className="whitespace-pre-wrap">
                    {displayedText}
                    <motion.span
                      className="inline-block w-2 h-4 bg-gray-700 ml-1"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
                    />
                  </pre>
                </motion.div>

                {/* Button */}
                <motion.button
                  className="mt-4 px-10 py-1.5 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-xs rounded-xl shadow transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                 Go Home
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Countdown Timer */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="flex gap-4"
      >
        {[
          { label: "Days", value: timeLeft.days.toString().padStart(2, "0") },
          { label: "Hours", value: timeLeft.hours.toString().padStart(2, "0") },
          { label: "Minutes", value: timeLeft.minutes.toString().padStart(2, "0") },
          { label: "Seconds", value: timeLeft.seconds.toString().padStart(2, "0") },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[80px] text-center border border-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 + index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              className="text-3xl font-bold text-blue-800 mb-1"
              key={item.value}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {item.value}
            </motion.div>
            <div className="text-xs text-blue-600 uppercase tracking-wide">{item.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
