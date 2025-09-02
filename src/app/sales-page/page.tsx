"use client"

import Image from "next/image"
import { useState } from "react"
import logo from '../../../public/gadcheap-01.png'
import productImage from '../../../public/cmfpro.png'
import { History, Truck } from "lucide-react"
import { MdDone } from "react-icons/md"
export default function HomePage() {
  const [selectedColor, setSelectedColor] = useState("Transparent")
  const [selectedSize, setSelectedSize] = useState("42mm")
  const [quantity, setQuantity] = useState(1)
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

  const basePrice = selectedSize === "42mm" ? 299 : 349
  const totalPrice = basePrice * quantity

  return (
    <main className="min-h-screen bg-white">
      {/* Sticky Navbar with Timer */}
      <nav className="sticky top-0 z-50 bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] text-white shadow-lg">
        <div className="max-w-10/12 md:max-w-9/12 mx-auto">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Image width={110} height={110} alt="logo" src={logo}></Image>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center flex items-center gap-1 md:gap-3">
                <div className="text-sm font-medium hidden md:block">Limited Time Offer Ends In:</div>
                <div className="text-xs font-medium block md:hidden">Ends In:</div>
                <div className="flex items-center space-x-2 text-lg font-bold">
                  <span className="bg-white/20 md:px-2 md:py-1 md:text-base text-xs px-1 py-0.5 rounded">{String(timeLeft.hours).padStart(2, "0")}</span>
                  <span>:</span>
                  <span className="bg-white/20 md:px-2 md:py-1 md:text-base text-xs px-1 py-0.5 rounded">{String(timeLeft.minutes).padStart(2, "0")}</span>
                  <span>:</span>
                  <span className="bg-white/20 md:px-2 md:py-1 md:text-base text-xs px-1 py-0.5 rounded">{String(timeLeft.seconds).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 max-w-10/12 md:max-w-9/12 mx-auto md:mt-10 mt-1">
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 justify-between gap-12 items-center">
            <div>
              <h1 className="md:text-5xl text-3xl font-bold text-gray-900 mb-4">
                Nothing CMF{" "}
                <span className="bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] bg-clip-text text-transparent">
                  Watch 3 Pro
                </span>{" "}
                Smart Watch
              </h1>
              <p className="md:text-xl text-gray-600 mb-8">
                Experience the future of wearable technology with transparent design, advanced health monitoring, and
                seamless connectivity.
              </p>
              <div className="flex items-center space-x-4 mb-8">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-gray-600">(4.8/5 from 2,847 reviews)</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-slate-800">
                  ${basePrice}
                </span>
                <span className="text-xl text-gray-400 line-through">${basePrice + 100}</span>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Save $100</span>
              </div>
            </div>
            <div className="w-full flex justify-end">
             
                <Image
              width={800}
              height={800}
                src={productImage}
                alt="Nothing CMF Watch 3 Pro"
                className="w-96 h-auto"
              />
            
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="md:py-20 py-10 md:bg-gray-50">
        <div className="max-w-10/12 md:max-w-9/12 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="md:text-xl text-gray-600">Discover what makes the CMF Watch 3 Pro extraordinary</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Transparent Design",
                description: "Iconic Nothing aesthetic with see-through elements",
                icon: "🔍",
              },
              {
                title: "Health Monitoring",
                description: "Advanced sensors for heart rate, sleep, and fitness tracking",
                icon: "❤️",
              },
              {
                title: "7-Day Battery",
                description: "Long-lasting battery with fast charging capability",
                icon: "🔋",
              },
              {
                title: "Water Resistant",
                description: "IP68 rating for swimming and water sports",
                icon: "💧",
              },
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      <section className="md:py-20 py-10 max-w-10/12 md:max-w-9/12 mx-auto">
        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Order Your CMF Watch 3 Pro</h2>
            <p className="md:text-xl text-gray-600">Complete your order and get free shipping worldwide</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl md:p-8 px-8">
            <form className="space-y-8">
              {/* Product Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Color</label>
                  <div className="space-y-2">
                    {["Transparent", "Black", "Silver"].map((color) => (
                      <label key={color} className="flex items-center">
                        <input
                          type="radio"
                          name="color"
                          value={color}
                          checked={selectedColor === color}
                          onChange={(e) => setSelectedColor(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-gray-700">{color}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Size</label>
                  <div className="space-y-2">
                    {[
                      { size: "42mm", price: 299 },
                      { size: "46mm", price: 349 },
                    ].map((option) => (
                      <label key={option.size} className="flex items-center">
                        <input
                          type="radio"
                          name="size"
                          value={option.size}
                          checked={selectedSize === option.size}
                          onChange={(e) => setSelectedSize(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-gray-700">
                          {option.size} - ${option.price}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Quantity</label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Customer Information */}
              <div className="border-t pt-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Customer Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your last name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border-t pt-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Shipping Address</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Street Address *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your street address"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your city"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">State/Province *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your state"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ZIP/Postal Code *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your ZIP code"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
                    <select
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select your country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="JP">Japan</option>
                      <option value="IN">India</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t pt-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Order Summary</h3>
                <div className="bg-gray-50 rounded-lg p-5 md:p-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 md:text-base text-sm">
                      CMF Watch 3 Pro ({selectedColor}, {selectedSize})
                    </span>
                    <span className="font-semibold">${basePrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="md:text-base text-sm text-gray-700">Quantity</span>
                    <span className="font-semibold">{quantity}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="md:text-base text-sm text-gray-700">Subtotal</span>
                    <span className="font-semibold">${totalPrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="md:text-base text-sm text-gray-700">Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-slate-800">
                        ${totalPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <button
                  type="submit"
                  className="flex-1 bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] text-white py-2 px-8 rounded-full font-semibold text-base hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Complete Order
                </button>
                
              </div>

              {/* Trust Badges */}
              <div className="border-t py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 md:gap-6 text-center">
                  <div className="flex items-center md:justify-center space-x-2">
                    <span className="text-blue-500 text-xl"><Truck></Truck></span>
                    <span className="text-gray-700 font-semibold">Free Worldwide Shipping</span>
                  </div>
                  <div className="flex items-center md:justify-center space-x-2">
                    <span className="text-blue-500 text-xl"><MdDone></MdDone></span>
                    <span className="text-gray-700 font-semibold">2-Year Warranty</span>
                  </div>
                  <div className="flex items-center md:justify-center space-x-2">
                    <span className="text-blue-500 text-xl"><History></History></span>
                    <span className="text-gray-700 font-semibold">30-Day Returns</span>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
