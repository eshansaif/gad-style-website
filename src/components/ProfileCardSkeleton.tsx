import React from "react";

export default function ProfileCardSkeleton() {
  return (
    <div className="border border-dashed border-gray-300 rounded-2xl p-6 mx-auto bg-white animate-pulse h-[65vh]">
      {/* Avatar */}
      <div className="flex justify-center">
        <div className="h-16 w-16 bg-gradient-to-br from-gray-300 to-slate-300 rounded-full" />
      </div>

      {/* Name */}
      <div className="mt-4 h-5 w-32 bg-gray-200 rounded mx-auto" />

      {/* Member Badge */}
      <div className="mt-3 h-4 w-24 bg-gray-200 rounded mx-auto" />

      {/* Top Row: Messages / Orders / Favorites / Coupons */}
      <div className="mt-20 grid grid-cols-4 gap-3 text-center">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center space-y-2">
            <div className="h-6 w-6 bg-gray-200 rounded-md" />
            <div className="h-3 w-10 bg-gray-200 rounded" />
          </div>
        ))}
      </div>

      <div className="my-5 border-t border-gray-200" />

      {/* Bottom Row: To Pay / To Ship / Shipped / To Review */}
      <div className="grid grid-cols-4 gap-3 text-center">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center space-y-2">
            <div className="h-6 w-6 bg-gray-200 rounded-md" />
            <div className="h-3 w-14 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
