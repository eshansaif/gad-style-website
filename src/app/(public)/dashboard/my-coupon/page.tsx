"use client";

import { useState, useEffect } from "react";
import { Clock, Search } from "lucide-react";
import axios from "axios";
import { useSession } from "next-auth/react";

export default function CouponsPage() {
  const [selected, setSelected] = useState("Available");
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log('coupons---',coupons);

     const { data: session } = useSession();

      console.log(session);

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API}/public/get-customer-coupon/${session?.customer?.id}`
        );

        console.log(res.data);
        if (res.data.success) {
          setCoupons(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching coupons:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading coupons...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 pt-2 text-gray-800">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between mb-4 gap-3">
        <h2 className="text-2xl font-bold text-blue-700">My Coupons</h2>
        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="border border-blue-300 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Available</option>
            <option>Expired</option>
          </select>
          <select className="border border-blue-300 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>Used</option>
          </select>

          <div className="flex border border-blue-300 rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Enter coupon code"
              className="px-3 py-1.5 w-48 bg-white outline-none text-sm"
            />
            <button className="bg-blue-600 p-2 text-white px-4 text-sm font-semibold hover:bg-blue-700">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Coupon List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {coupons.map((coupon) => (
          <div
            key={coupon.customer_coupon_id}
            className="bg-gradient-to-b from-blue-200 to-blue-100 rounded-xs overflow-hidden relative"
          >
            <div className="absolute -left-3 top-10 z-50 -translate-y-1/2 w-5 md:h-6 h-7">
              <div className="w-full h-full bg-gray-50 rounded-r-full"></div>
            </div>
            <div className="absolute -right-3 top-10 z-50 -translate-y-1/2 w-5 md:h-6 h-7">
              <div className="w-full h-full bg-gray-50 rounded-l-full"></div>
            </div>

            <div className="bg-blue-500 text-white font-semibold text-center py-2 border-dotted border-b-4">
              {coupon.coupon_code}
            </div>

            <div className="p-4 text-center space-y-2">
              <div className="text-3xl font-bold text-blue-700">
                ৳{coupon.amount}
              </div>
              <div className="text-sm flex justify-center items-center gap-1 text-blue-700">
                <Clock className="w-4 h-4" />
                Expires on {new Date(coupon.expire_date).toLocaleDateString()}
              </div>
              <p className="text-xs text-gray-600">
                Collected at {coupon.collected_at}
              </p>
              <p className="text-sm font-medium text-gray-700">
                Limited quantity, first use first served
              </p>
            </div>

            <div className="bg-blue-50 border-t border-dashed border-blue-400 p-3 text-center text-sm font-medium text-gray-700">
              Minimum Order ৳{coupon.minimum_order_amount}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-4">
        <p>Showing Results 1 - {coupons.length} of {coupons.length}</p>
        <div className="flex items-center gap-3">
          <button className="px-3 py-1 rounded border border-blue-300 text-blue-600 hover:bg-blue-100">
            Previous
          </button>
          <span className="font-semibold">1</span>
          <button className="px-3 py-1 rounded border border-blue-300 text-blue-600 hover:bg-blue-100">
            Next
          </button>
        </div>
      </div>

      {/* Rules */}
      <div className="mt-6 border-t pt-4 text-sm text-gray-700">
        <h3 className="font-semibold text-blue-700 mb-2">Coupon Rules:</h3>
        <ol className="list-decimal list-inside space-y-1">
          <li>One coupon to be used per order.</li>
          <li>All expiration times are subject to Beijing time (GMT +8:00).</li>
          <li>
            Coupon will be applied if minimum order is met prior to shipping fee.
          </li>
          <li>
            A Seller Coupon can be used with a GC Coupon only if the required minimum order is met for both coupons, excluding shipping fees.
          </li>
        </ol>
      </div>
    </div>
  );
}
