'use client';

import { usePathname } from 'next/navigation';
import React from 'react';
import clsx from 'clsx';

const Step = () => {
  const pathname = usePathname();

  const isCartCompleted = ['/checkout', '/order-success'].includes(pathname);
  const isCheckoutCompleted = ['/order-success'].includes(pathname);

  return (
    <div>
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center md:space-x-28 space-x-10">

          {/* Step 1: Shopping Cart */}
          <div className="flex items-center flex-shrink-0">
            <div className={clsx(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-xs md:text-xl",
              pathname === '/cart' || isCartCompleted
                ? "bg-blue-600 text-white"
                : "bg-gray-300 text-gray-500"
            )}>
              01
            </div>
            <div className="ml-3">
              <div className={clsx(
                "font-semibold text-xs md:text-base",
                pathname === '/cart' || isCartCompleted ? "text-black" : "text-gray-400"
              )}>
                Shopping Cart
              </div>
              <div className={clsx(
                "text-[10px] md:text-sm",
                pathname === '/cart' || isCartCompleted ? "text-gray-600" : "text-gray-400"
              )}>
                Manage Your Items List
              </div>
            </div>
          </div>

          {/* Step 2: Checkout */}
          <div className="flex items-center flex-shrink-0">
            <div className={clsx(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-xs md:text-xl",
              pathname === '/checkout' || isCheckoutCompleted
                ? "bg-blue-600 text-white"
                : "bg-gray-300 text-gray-500"
            )}>
              02
            </div>
            <div className="ml-3">
              <div className={clsx(
                "font-semibold text-xs md:text-base",
                pathname === '/checkout' || isCheckoutCompleted ? "text-black" : "text-gray-400"
              )}>
                Checkout Details
              </div>
              <div className={clsx(
                "text-[10px] md:text-sm",
                pathname === '/checkout' || isCheckoutCompleted ? "text-gray-600" : "text-gray-400"
              )}>
                Checkout Your Items List
              </div>
            </div>
          </div>

          {/* Step 3: Order Complete */}
          <div className="flex items-center flex-shrink-0">
            <div className={clsx(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-xs md:text-xl",
              pathname === '/order-success'
                ? "bg-blue-600 text-white"
                : "bg-gray-300 text-gray-500"
            )}>
              03
            </div>
            <div className="ml-3">
              <div className={clsx(
                "font-bold text-xs md:text-base",
                pathname === '/order-success' ? "text-black" : "text-gray-400"
              )}>
                Order Complete
              </div>
              <div className={clsx(
                "text-[10px] md:text-sm",
                pathname === '/order-success' ? "text-gray-600" : "text-gray-400"
              )}>
                Review And Submit Your Order
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Step;
