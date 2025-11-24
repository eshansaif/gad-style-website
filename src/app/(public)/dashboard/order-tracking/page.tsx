"use client";

import {
  ArrowLeft,
  Box,
  FileDown,
  MapPinHouse,
  RefreshCcw,
  Search,
  Truck,
  PackageSearch,
} from "lucide-react";
import Image from "next/image";
import { BsCartCheck } from "react-icons/bs";
import { useState } from "react";
import toast from "react-hot-toast";

function formatCurrency(amount: number | string) {
  if (!amount) return "৳0";
  return `৳${Number(amount).toLocaleString()}`;
}

export default function OrderTracking() {
  const [invoiceId, setInvoiceId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<any>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!invoiceId.trim()) return;
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API}/search-web-invoice`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            invoice_id: invoiceId,
            user_id: process.env.NEXT_PUBLIC_USER_ID,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Request failed");

      const found = data?.data?.data?.[0];
      if (!found) {
        toast.error("Invoice not found");
        setOrder(null);
        return;
      }
      setOrder(found);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setError(err.message);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }

  const orderSteps = [
    { title: "Order Placed", icon: BsCartCheck },
    { title: "Order Packed", icon: Box },
    { title: "In Transit", icon: RefreshCcw },
    { title: "Out for delivery", icon: Truck },
    { title: "Delivered", icon: MapPinHouse },
  ];

  const status = order?.tran_status || 0;
  const progress = ((status - 1) / (orderSteps.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Search Section (moves to top when order exists) */}
      <div
        className={`w-full sticky top-0 z-20 bg-gray-50 transition-all duration-700 ease-in-out ${
          order ? "pt-6 pb-4 border-b border-gray-200 shadow-sm" : "flex-1"
        }`}
      >
        <div
          className={`max-w-xl mx-auto flex flex-col items-center justify-center transition-all duration-700 ${
            order ? "transform translate-y-0" : "h-[80vh]"
          }`}
        >
          {/* Gradient icon (hide when order is loaded) */}
          {!order && (
            <div className="flex flex-col items-center mb-6 transition-opacity">
              <div className="p-6 rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_70%,rgba(38,217,253,1)_100%)] text-white shadow-md mb-3">
                <PackageSearch size={48} />
              </div>
              <h1 className="text-2xl font-semibold text-gray-800 mb-2">
                Track Your Order
              </h1>
              <p className="text-gray-500 text-center max-w-sm">
                Enter your invoice ID to view order details, products, and
                delivery progress — all in real time.
              </p>
            </div>
          )}

          {/* Search input */}
          <form
            onSubmit={handleSearch}
            className={`flex items-center w-full max-w-md bg-white border ${
              order ? "border-gray-300" : "border-gray-200"
            } rounded-full shadow-sm overflow-hidden focus-within:ring-1 focus-within:ring-blue-500`}
          >
            <input
              type="text"
              placeholder="Enter your invoice ID"
              value={invoiceId}
              onChange={(e) => setInvoiceId(e.target.value)}
              className="flex-1 px-4 py-3 text-sm outline-none bg-transparent"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-3 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_70%,rgba(38,217,253,1)_100%)] text-white hover:scale-[1.02] transition-all disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <RefreshCcw className="animate-spin" size={20} />
              ) : (
                <Search size={20} />
              )}
            </button>
          </form>

          {error && (
            <p className="mt-3 text-sm text-red-500 animate-fadein">{error}</p>
          )}
        </div>
      </div>

      {/* Order content */}
      {order && (
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-12 w-full animate-fadein">
          <div className="bg-white rounded-xl shadow-sm p-8">
            {/* Order Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-center md:text-left">
              <div>
                <p className="text-gray-500 text-sm mb-1">Invoice ID</p>
                <p className="font-semibold text-gray-800">
                  {order.invoice_id}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Customer</p>
                <p className="font-semibold text-gray-800">
                  {order.customer_name}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Payment Mode</p>
                <p className="font-semibold text-gray-800">{order.pay_mode}</p>
              </div>
              <div className="flex justify-center md:justify-end">
                <div className="rounded-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_70%,rgba(38,217,253,1)_100%)] p-3 shadow-md w-12 h-12 flex items-center justify-center">
                  <FileDown color="white" />
                </div>
              </div>
            </div>

            {/* Step Progress */}
            <div className="relative my-12 px-4">
              <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200 rounded-full"></div>
              <div
                className="absolute top-6 left-0 h-0.5 bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_70%,rgba(38,217,253,1)_100%)] rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              ></div>

              <div className="flex justify-between items-start relative">
                {orderSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center flex-1 z-10"
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 shadow-sm transition-all ${
                          i < status
                            ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_70%,rgba(38,217,253,1)_100%)] text-white"
                            : "bg-gray-300 text-gray-500"
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <p className="text-xs md:text-sm font-medium text-gray-900">
                        {step.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Items List */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Items from this order
                </h3>
                <p className="text-sm text-gray-500">
                  Paid Amount:{" "}
                  <span className="font-semibold text-gray-700">
                    {formatCurrency(order.paid_amount)}
                  </span>
                </p>
              </div>

              {order.sales_details?.map((item: any) => {
                const p = item.product_info;
                const img =
                  p.image_path && p.image_path.startsWith("http")
                    ? p.image_path
                    : p.image_path
                    ? `https://adminapi.applegadgetsbd.com/storage/media/large/${p.image_path}`
                    : "/placeholder.png";

                return (
                  <div
                    key={item.id}
                    className="border rounded-lg p-4 mb-3 flex justify-between items-center hover:shadow-md transition"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
                        <Image
                          alt={p.name}
                          width={64}
                          height={64}
                          src={img}
                          className="object-contain w-full h-full"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 leading-5">
                          {p.name}
                        </h4>
                        <p className="text-sm text-gray-600">SKU: {p.sku}</p>
                        <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-gray-800">
                        {formatCurrency(item.price)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Delivery Info */}
            <div className="border-t pt-6 grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                  Delivery Details
                </h3>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Name:</span>{" "}
                  {order.delivery_customer_name}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Phone:</span>{" "}
                  {order.delivery_customer_phone}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Address:</span>{" "}
                  {order.delivery_customer_address}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Method:</span>{" "}
                  {order.delivery_method?.type_name}
                </p>
              </div>

              <div className="text-right md:text-left">
                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                  Price Summary
                </h3>
                <p className="text-sm text-gray-700">
                  Subtotal:{" "}
                  <span className="font-semibold">
                    {formatCurrency(order.sub_total)}
                  </span>
                </p>
                <p className="text-sm text-gray-700">
                  Delivery Fee:{" "}
                  <span className="font-semibold">
                    {formatCurrency(order.delivery_fee)}
                  </span>
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  Total: {formatCurrency(order.paid_amount)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile fallback */}
      <div className="md:hidden text-center p-6 text-gray-600">
        <p>Currently optimized for desktop experience.</p>
      </div>
    </div>
  );
}
