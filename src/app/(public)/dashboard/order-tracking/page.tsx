"use client";

import { SearchIcon } from "lucide-react";
import { useState, FormEvent } from "react";
import orderRecived from "../../../../../public/orderRecived.png";
import orderConfirmed from "../../../../../public/orderConfirmd.png";
import deliveryProccesing from "../../../../../public/deliveryProcc.png";
import orderDelivered from "../../../../../public/deliveryComplete.png";
import Image from "next/image";
import toast from "react-hot-toast";

interface Step {
  title: string;
  image: any; // Static image imports from /public are typed as 'any' in Next.js
}

interface OrderResponse {
  data?: {
    data?: {
      invoice_id?: string;
      tran_status?: number;
    }[];
  };
  message?: string;
}

const STEPS: Step[] = [
  { title: "Order Received", image: orderRecived },
  { title: "Order Confirmed", image: orderConfirmed },
  { title: "Delivery Processing", image: deliveryProccesing },
  { title: "Order Delivered", image: orderDelivered },
];

export default function Page() {
  const [orderId, setOrderId] = useState<string>("");
  const [transStatus, setTransStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
const userId = process.env.NEXT_PUBLIC_USER_ID || 215;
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

      if (!response.ok) throw new Error(data.message || "Failed to fetch order status");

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

  return (
    <div className="w-full min-h-screen flex flex-col items-center px-4 py-2">
      {/* <CurrencyConverter baseBDT={500} /> */}

      <div className="w-full text-black pt-5">
        
        <div className="flex md:flex-row flex-col gap-5 md:gap-0 justify-between items-center w-full">

            <h1 className="text-lg font-semibold poppins w-40">Order Tracking</h1>
            <form onSubmit={handleSubmit} className="w-full">
          <div className="space-y-4">
            <div className="lg:flex lg:items-center justify-start lg:justify-end">
              <label className="block font-semibold mr-2 text-center text-sm">
                Transaction ID:
              </label>
              <div className="flex justify-center lg:flex-row mt-1 lg:mt-0">
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Enter transaction Id"
                  className="flex justify-start lg:px-3 px-3 w-56 lg:w-60 py-2 bg-gray-100 rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#adadad]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="p-1 px-4 bg-[#252525] text-white rounded-r-md hover:bg-gray-900 transition-colors disabled:opacity-50"
                >
                  <SearchIcon size={23} />
                </button>
              </div>
            </div>
          </div>
        </form>

        </div>

        {loading && <p className="mt-4 text-gray-500 text-center">Loading...</p>}
        {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
      </div>

      {/* Step Progress */}
      <div className="relative md:gap-0 gap-10 flex flex-col md:flex-row justify-between items-center w-full max-w-6xl mx-auto mt-10">
        <div className="absolute top-1/2 md:top-1/4 left-0 w-full h-[2px] bg-gray-200 md:block hidden" />
        <div
          className="absolute top-1/2 md:top-1/4 left-0 h-[2px] bg-blue-500 transition-all duration-500 hidden md:block"
          style={{
            width: transStatus
              ? `${((transStatus - 1) / (STEPS.length - 1)) * 100}%`
              : "0%",
          }}
        />

        {STEPS.map((step, index) => {
          const isMatched = transStatus !== null;
          const isActive = isMatched && index < (transStatus ?? 0);

          return (
            <div
              key={index}
              className="relative flex flex-col items-center z-10 text-center transition-all duration-300"
            >
              <div
                className={`
                  md:w-36 md:h-36 w-20 h-20 mb-4 rounded-full flex items-center justify-center p-4 transition-all duration-300
                  ${isActive
                    ? "bg-[#87e8e214] opacity-100 grayscale-0"
                    : "bg-gray-100 opacity-50 grayscale"}
                `}
              >
                <Image
                  width={100}
                  height={100}
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div
                className={`
                  md:w-6 md:h-6 h-4 w-4 rounded-full border-2 flex items-center justify-center transition-all duration-300
                  ${isActive
                    ? "border-blue-500 bg-blue-500"
                    : "border-gray-300 bg-white"}
                `}
              >
                {isActive && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>

              <span className="mt-2 text-sm font-medium text-gray-600">
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
