"use client";
import React from "react";
import {
  ShoppingBag,
  Truck,
  ClipboardList,
  Hash,
  CalendarFold,
  CircleDollarSign,
  CreditCardIcon,
} from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import Step from "@/components/Step";
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";
import { useAppSelector } from "@/store/hooks";

const OrderSuccessPageClient = ({ id, data, paymentMethod }) => {
  const couponData = useAppSelector((state) => state.coupon.current);
  console.log(couponData);
  return (
    <div className="min-h-screen bg-white pb-10 pt-5 px-4 poppins">
      <Step />
      <Separator />

      {/* Success message */}
      <div className="text-center mt-6">
        <h2 className="text-gray-700 font-semibold text-lg md:text-xl flex justify-center items-center gap-2">
          <IoCheckmarkDoneCircleSharp
            color="green"
            size={30}
          ></IoCheckmarkDoneCircleSharp>
          Thank you. Your order has been received.
        </h2>
      </div>

      {/* Order Info Summary */}
      <div className="border-dotted border-2 border-green-500 mt-5 max-w-3xl mx-auto rounded-md grid md:grid-cols-4 grid-cols-2 gap-y-5 md:gap-y-0 p-5 text-sm text-center">
        <div>
          <p className="text-gray-500 flex justify-center gap-1 mb-1 items-center">
            <Hash size={17}></Hash> Order Number
          </p>
          <p className="font-semibold text-gray-800">{id}</p>
        </div>
        <div>
          <p className="text-gray-500 flex justify-center gap-1 mb-1 items-center">
            <CalendarFold size={17}></CalendarFold>
            Date
          </p>
          <p className="font-semibold text-gray-800">
            {new Date(data.data.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div>
          <p className="text-gray-500 flex justify-center gap-1 mb-1 items-center">
            <CircleDollarSign size={17}></CircleDollarSign>
            Total
          </p>
          <p className="font-semibold text-gray-800">
            ৳{data?.data?.sub_total}
          </p>
        </div>
        <div>
          <p className="text-gray-500 flex justify-center gap-1 mb-1 items-center">
            <CreditCardIcon size={17}></CreditCardIcon>
            Payment Method
          </p>
          <p className="font-semibold text-gray-800 texsta">{paymentMethod}</p>
        </div>
      </div>

      {/* Order Details */}
      <div className="max-w-3xl mx-auto mt-8 border rounded-md shadow-sm">
        <div className="p-6">
          <h3 className="text-xl font-semibold text-center text-gray-800 mb-6 flex justify-center items-center gap-2">
            <ClipboardList size={20}></ClipboardList>
            Order details
          </h3>

          <div className="border-t border-gray-200 pt-4">
            <div>
              {data?.data?.sales_details?.map?.((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center mb-4"
                >
                  <p className="text-gray-800 font-medium">
                    {item.product_info.name}{" "}
                    {item.product_item
                      ? item.product_item.attributes
                          .map((p) => p.attribute_value.value)
                          .join?.(" ")
                      : ""}{" "}
                    × {item.qty}
                  </p>
                  <p className="text-gray-800 font-medium">৳{item.price}</p>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 text-sm text-gray-700 space-y-2">
              <div className="flex justify-between">
                <span className="font-semibold">Subtotal:</span>
                <span>৳{data?.data?.sub_total}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Shipping:</span>
                <span>
                  ৳{data?.data?.delivery_fee}{" "}
                  <span className="text-xs text-gray-400">via Flat rate</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Payment method:</span>
                <span>{paymentMethod}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-base border-t pt-4 mt-2">
              <span>TOTAL:</span>
              <span className="text-red-500">
                ৳{parseInt?.(data?.data?.sub_total) + data?.data?.delivery_fee}
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-col md:flex-row gap-3 justify-center items-center">
            <Link
              href="/"
              className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-3 px-4 rounded-md font-semibold flex justify-center items-center gap-2 w-full text-sm"
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>
            <button className="border border-gray-300 py-3 px-4 rounded-md font-semibold w-full text-gray-700 hover:bg-gray-100 transition flex items-center justify-center gap-2 cursor-pointer text-sm">
              <Truck size={18} />
              Track Your Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPageClient;
