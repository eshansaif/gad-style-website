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
      <div className="flex w-full items-center px-3 py-4 md:py-6 md:rounded-none rounded-sm">
        <div className="flex items-center md:space-x-28 space-x-5 overflow-x-auto no-scrollbar px-5">

          {/* Step 1: Shopping Cart */}
          <div className="flex items-center flex-shrink-0 md:gap-2">
            <div className={clsx(
              "md:w-10 md:h-10 w-7 h-7 rounded-full flex items-center justify-center text-xl md:text-5xl",
              pathname === '/cart' || isCartCompleted
                ? " text-black font-medium"
                : "text-gray-400"
            )}>
              01
            </div>
            <div className="md:ml-2 ml-1">
              <div className={clsx(
                "font-medium text-xs md:text-xl uppercase",
                pathname === '/cart' || isCartCompleted ? "text-black font-semibold" : "  text-gray-400"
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
          <div className="flex items-center flex-shrink-0 gap-1 md:gap-3">
            <div className={clsx(
              "md:w-10 md:h-10 w-7 h-7 rounded-full flex items-center justify-center text-xl md:text-5xl",
              pathname === '/checkout' || isCheckoutCompleted
                ? " text-black font-medium"
                : "text-gray-400"
            )}>
              02
            </div>
            <div className="md:ml-2 ml-1">
              <div className={clsx(
                "font-medium uppercase text-xs md:text-xl",
                pathname === '/checkout' || isCheckoutCompleted ? "  text-black font-semibold" : "text-gray-400"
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
          <div className="flex items-center flex-shrink-0 gap-1 md:gap-3">
            <div className={clsx(
              "md:w-10 md:h-10 w-7 h-7 rounded-full flex items-center justify-center text-xl md:text-5xl",
              pathname === '/order-success'
                ? "text-black font-medium"
                : "text-gray-400"
            )}>
              03
            </div>
            <div className="md:ml-2 ml-1">
              <div className={clsx(
                "text-xs uppercase font-medium md:text-xl",
                pathname === '/order-success' ? "text-black font-semibold" : "text-gray-400"
              )}>
                Order Complete
              </div>
              <div className={clsx(
                "text-[10px] md:text-sm",
                pathname === '/order-success' ? "text-gray-600" : "text-gray-400"
              )}>
                Review Your Order
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Step;
