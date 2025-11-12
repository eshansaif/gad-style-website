"use client";

import { useState, FormEvent } from "react";
import {
  ArrowLeft,
  Box,
  FileDown,
  MapPinHouse,
  RefreshCcw,
  Search,
  Truck,
} from "lucide-react";
import { BsCartCheck } from "react-icons/bs";
import Image from "next/image";
import toast from "react-hot-toast";

interface OrderResponse {
  data?: {
    data?: {
      invoice_id?: string;
      tran_status?: number;
    }[];
  };
  message?: string;
}

export default function OrderTracking() {
  const [orderId, setOrderId] = useState<string>("");
  const [transStatus, setTransStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const userId = process.env.NEXT_PUBLIC_USER_ID || 215;

  const orderSteps = [
    { id: 1, title: "Order Placed" },
    { id: 2, title: "Order Packed" },
    { id: 3, title: "In Transit" },
    { id: 4, title: "Out for Delivery" },
    { id: 5, title: "Delivered" },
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API}/search-web-invoice`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ invoice_id: orderId, user_id: userId }),
        }
      );

      const data: OrderResponse = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Failed to fetch order status");

      const orderData = data?.data?.data?.[0];
      const status = orderData?.tran_status;

      if (!orderData || orderData.invoice_id !== orderId) {
        toast.error("Invoice ID does not match");
        setTransStatus(null);
        setLoading(false);
        return;
      }

      if (status !== undefined && typeof status === "number") {
        setTransStatus(status);
      } else {
        setTransStatus(null);
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch order details");
      setTransStatus(null);
    } finally {
      setLoading(false);
    }
  };

  // Calculate progress width based on transStatus
  const completedSteps = transStatus ? transStatus : 0;
  const progressWidth =
    completedSteps > 0
      ? ((completedSteps - 1) / (orderSteps.length - 1)) * 100
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 my-5 md:my-0">
      {/* Desktop View */}
      <div className="hidden md:block">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <button className="mr-4 text-gray-700 hover:text-gray-900 flex font-medium items-center gap-1 cursor-pointer">
              <ArrowLeft size={15} /> Order Details
            </button>

            <form
              onSubmit={handleSubmit}
              className="flex items-center border border-gray-300 rounded-sm px-3 py-2.5 w-full max-w-xs"
            >
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Search an invoice"
                className="flex-1 outline-none bg-transparent text-sm"
              />
              <button type="submit" disabled={loading}>
                <Search className="w-5 h-5 text-gray-500" />
              </button>
            </form>
          </div>

          {loading && (
            <p className="text-center text-gray-500 mt-4">Checking status...</p>
          )}
          {error && (
            <p className="text-center text-red-500 font-medium mt-2">{error}</p>
          )}

          {/* Order Info */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div className="grid grid-cols-4 gap-8 mb-8 items-center justify-around justify-items-center">
                <div>
                  <p className="text-gray-600 text-sm">Order Number</p>
                  <p className="font-semibold">{orderId}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Status</p>
                  <p className="font-semibold text-green-600">
                    {orderSteps[completedSteps - 1]?.title || "Pending"}
                  </p>
                </div>

                <div className="p-2 col-span-2 rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] w-12 h-12 flex items-center justify-center">
                  <FileDown color="white" />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative my-12 px-8">
                <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-300 rounded-full"></div>
                <div
                  className="absolute top-6 left-0 h-0.5 bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-full transition-all duration-1000 ease-in-out"
                  style={{ width: `${progressWidth}%` }}
                ></div>

                <div className="flex justify-between items-start relative">
                  {orderSteps.map((step, index) => {
                    const completed = index < completedSteps;
                    return (
                      <div
                        key={step.id}
                        className="flex flex-col items-center relative z-10 flex-1"
                      >
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all duration-500 ease-in-out ${
                            completed
                              ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)]"
                              : "bg-gray-300"
                          }`}
                          style={{ transitionDelay: `${index * 200}ms` }}
                        >
                          {index === 0 && (
                            <BsCartCheck
                              className={`w-6 h-6 ${
                                completed ? "text-white" : "text-gray-500"
                              }`}
                            />
                          )}
                          {index === 1 && (
                            <Box
                              className={`w-6 h-6 ${
                                completed ? "text-white" : "text-gray-500"
                              }`}
                            />
                          )}
                          {index === 2 && (
                            <RefreshCcw
                              className={`w-6 h-6 ${
                                completed ? "text-white" : "text-gray-500"
                              }`}
                            />
                          )}
                          {index === 3 && (
                            <Truck
                              className={`w-6 h-6 ${
                                completed ? "text-white" : "text-gray-500"
                              }`}
                            />
                          )}
                          {index === 4 && (
                            <MapPinHouse
                              className={`w-6 h-6 ${
                                completed ? "text-white" : "text-gray-500"
                              }`}
                            />
                          )}
                        </div>
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          {step.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Example Product Info */}
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold mb-4">
                    Items from the order
                  </h3>
                  <p className="text-gray-600 text-sm">
                    <span className="font-semibold text-gray-800">
                      Tracking ID:
                    </span>{" "}
                    #{orderId}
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
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">Realme Buds 2</h4>
                        <p className="text-sm text-gray-600">Earpods</p>
                        <p className="text-sm text-gray-600">
                          Colour: <span className="text-blue-600">Blue</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          Delivery: <span>24th Feb, 2025</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-16">
                      <span>1</span>
                      <span className="font-semibold">৳83000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <div className="bg-white p-4">
          <form onSubmit={handleSubmit}>
            <div className="flex border border-gray-300 rounded-sm px-3 py-2 mb-4">
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Search an invoice"
                className="flex-1 outline-none bg-transparent text-sm"
              />
              <button type="submit" disabled={loading}>
                <Search className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </form>

          {shipmentHistory.map((item, index) => (
            <div key={index} className="flex items-start space-x-3 mb-3">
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

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
