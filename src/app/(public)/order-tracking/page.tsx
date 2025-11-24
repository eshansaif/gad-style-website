"use client";

import {
  ArrowLeft,
  Box,
  FileDown,
  House,
  MapPinHouse,
  Mic,
  RefreshCcw,
  Search,
  Truck,
  X,
} from "lucide-react";
import Image from "next/image";
import { BsCartCheck } from "react-icons/bs";

export default function OrderTracking() {
  const orderSteps = [
    { id: 1, title: "Order Placed", date: "Feb 20th, 2021", completed: true },
    { id: 2, title: "Order Packed", date: "Feb 20th, 2021", completed: true },
    { id: 3, title: "In Transit", date: "Feb 20th, 2021", completed: true },
    {
      id: 4,
      title: "Out for delivery",
      date: "Feb 20th, 2021",
      completed: true,
    },
    { id: 5, title: "Delivered", date: "Feb 20th, 2021", completed: true },
  ];

  const shipmentHistory = [
    {
      title: "Arriving Today",
      subtitle: "Your order will arrive today",
      date: "Sat, Aug 21 2022",
      icon: "📍",
    },
    {
      title: "Has Been Shipped",
      subtitle: "Package is on the way",
      date: "Thu, Aug 18 2022",
      icon: "🚚",
    },
    {
      title: "Has Been Picked Up",
      subtitle: "Package has been picked up",
      date: "Thu, Aug 18 2022",
      icon: "📦",
    },
  ];

  // Calculate progress width
  const completedSteps = orderSteps.filter((step) => step.completed).length;
  const progressWidth = ((completedSteps - 1) / (orderSteps.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gray-50 my-5 md:my-0">
      {/* Desktop View */}
      <div className="hidden md:block">
        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Order Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center">
              <button className="mr-4 text-gray-700 hover:text-gray-900 flex font-medium items-center gap-1 cursor-pointer">
                <ArrowLeft size={15}></ArrowLeft> Order Details
              </button>
            </div>
            <div className="flex items-center border border-gray-300 rounded-sm px-3 py-2.5 w-full max-w-xs">
              <input
                type="text"
                placeholder="Search a invoice"
                className="flex-1 outline-none bg-transparent text-sm"
              />
              <Search className="w-5 h-5 text-gray-500" />
            </div>
          </div>

          {/* Order Info */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="grid grid-cols-4 gap-8 mb-8 items-center justify-around justify-items-center">
              <div>
                <p className="text-gray-600 text-sm">Order Number</p>
                <p className="font-semibold">54879861231</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">No of Items</p>
                <p className="font-semibold">2 Items</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Status</p>
                <p className="font-semibold text-green-600">Delivered</p>
              </div>

              <div className="p-2 rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] w-12 h-12 flex items-center justify-center">
                <FileDown color="white"></FileDown>
              </div>
            </div>

            {/* Order Tracking */}
            <div className="mb-8">
              {/* Progress Steps */}
              <div className="relative my-12 px-8">
                <div className="flex justify-between items-start relative">
                  {/* Progress Line Background */}
                  <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-300 rounded-full"></div>

                  {/* Animated Progress Line */}
                  <div
                    className="absolute top-6 left-0 h-0.5 bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)]  rounded-full transition-all duration-1000 ease-in-out"
                    style={{ width: `${progressWidth}%` }}
                  ></div>

                  {orderSteps.map((step, index) => (
                    <div
                      key={step.id}
                      className="flex flex-col items-center relative z-10 flex-1"
                    >
                      {/* Icon Container */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all duration-500 ease-in-out ${
                          step.completed
                            ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)]"
                            : "bg-gray-300"
                        }`}
                        style={{ transitionDelay: `${index * 200}ms` }}
                      >
                        {/* Shopping Cart Icon */}
                        {index === 0 && (
                          <BsCartCheck
                            className={`w-6 h-6 ${
                              step.completed ? "text-white" : "text-gray-500"
                            }`}
                          ></BsCartCheck>
                        )}

                        {/* Package Icon */}
                        {index === 1 && (
                          <Box
                            className={`w-6 h-6 ${
                              step.completed ? "text-white" : "text-gray-500"
                            }`}
                          ></Box>
                        )}

                        {/* Truck Icon */}
                        {index === 2 && (
                          <RefreshCcw
                            className={`w-6 h-6 ${
                              step.completed ? "text-white" : "text-gray-500"
                            }`}
                          ></RefreshCcw>
                        )}

                        {/* Delivery Truck Icon */}
                        {index === 3 && (
                          <Truck
                            className={`w-6 h-6 ${
                              step.completed ? "text-white" : "text-gray-500"
                            }`}
                          ></Truck>
                        )}

                        {/* House Icon */}
                        {index === 4 && (
                          <MapPinHouse
                            className={`w-6 h-6 ${
                              step.completed ? "text-white" : "text-gray-500"
                            }`}
                          ></MapPinHouse>
                        )}
                      </div>

                      {/* Step Text */}
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          {step.title}
                        </p>
                        <p className="text-xs text-gray-600">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Items from order */}
            <div>
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold mb-4">
                  Items from the order
                </h3>
                <p className="text-gray-600 text-sm">
                  <span className="font-semibold text-gray-800">
                    Tracking ID:
                  </span>{" "}
                  #1
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Product</span>
                  <div className="flex space-x-16">
                    <span className="text-gray-600">Quantity</span>
                    <span className="text-gray-600">Total</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-200 rounded-lg flex items-center justify-center">
                      <Image
                        alt="product"
                        width={100}
                        height={100}
                        src="/p-1.jpg"
                      ></Image>
                    </div>
                    <div>
                      <h4 className="font-semibold">Realme Buds 2</h4>
                      <p className="text-sm text-gray-600">Earpods</p>
                      <p className="text-sm text-gray-600">
                        Colour: <span className="text-blue-600">Blue</span>
                      </p>
                      <p className="text-sm text-gray-600">
                        Seating: <span>3-seater</span>
                      </p>
                      <p className="text-sm text-gray-600">
                        Delivery: <span>24th Feb, 2021</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-16">
                    <span>1</span>
                    <span className="font-semibold">₹83,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        {/* Map Section */}
        <div className="relative h-64 bg-gray-200">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 relative">
              {/* Tracking line */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 300 200"
              >
                <path
                  d="M50 150 Q150 50 250 100"
                  stroke="#3B82F6"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
                <circle
                  cx="50"
                  cy="150"
                  r="6"
                  fill="#3B82F6"
                  className="animate-pulse"
                />
                <circle
                  cx="250"
                  cy="100"
                  r="6"
                  fill="#3B82F6"
                  className="animate-pulse"
                />
              </svg>

              {/* Delivery truck indicator */}
              <div className="absolute top-16 right-12 bg-gray-800 text-white px-2 py-1 rounded text-xs">
                On the way
              </div>
            </div>
          </div>
        </div>

        {/* Shipment Timeline */}
        <div className="bg-white p-4">
          <div className="space-y-4">
            {shipmentHistory.map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">{item.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                  <p className="text-xs text-blue-600 mt-1">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View Details Button */}
        <div className="p-4">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
