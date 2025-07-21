import { ArrowDownToLine, CalendarClock, House, NotebookPen, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { IoCloseSharp } from 'react-icons/io5';

const MobileSidebar = ({isSidebarOpen, toggleSidebar, categoriesData}) => {
    return (
        <div>
             <div
              className={`fixed top-0 left-0 h-screen bg-white w-80 max-w-[85vw] text-slate-100 shadow-2xl z-[999999] transform transition-all duration-500 ease-out border-r border-slate-700/50 ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              {/* Sidebar Header - Smaller */}
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-4 border-b border-slate-700/50 z-[899999]">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1 text-sm">
                    <Image
                    width={100}
                    height={35}
                    src='/user.jpg'
                    alt="ECommerce Logo"
                    className="w-16 p-1 h-auto rounded-full"
                  />
                  <p className="text-gray-300">Sign in</p> or  <p className="text-gray-300">Join Free</p>
                  </div>
                  <button
                    onClick={toggleSidebar}
                    className="md:hidden p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20"
                  >
                    <IoCloseSharp size={16} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Sidebar Content - Smaller */}
              <div className="p-4 bg-white text-black space-y-5 h-[calc(100vh-80px)] overflow-y-auto">

              <div className='overflow-y-auto'>
                  <h3 className="text-base font-semibold mb-4 flex items-center space-x-2 text-gray-800">
                  <House className="mr-2" size={20} color="gray"></House>
                Home
                </h3>
                  <h3 className="text-base font-semibold mb-4 flex items-center space-x-2 text-gray-800">
                  <NotebookPen className="mr-2" size={20} color="gray"></NotebookPen>
                All Categories
                </h3>

                <ul className="space-y-1.5  overflow-y-auto ml-4">
                  {categoriesData?.map((item, idx) => (
                    <Link
                      key={idx}
                      onClick={toggleSidebar}
                      href={`/category/${encodeURIComponent(item?.category_id)}?category=${encodeURIComponent(
                        item?.name,
                      )}&total=${encodeURIComponent(item?.product_count)}`}
                      className="block p-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group border border-transparent hover:border-slate-700/50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-slate-800 group-hover:text-white font-medium transition-colors duration-300 text-sm">
                          {item.name}
                        </span>
                        <span className="text-xs  text-slate-800 group-hover:text-black transition-all duration-300">
                          {item?.product_count}
                        </span>
                      </div>
                    </Link>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-base font-semibold mb-4 flex items-center space-x-2 text-gray-800">
                  <User className="mr-2"></User>
                  My Gad-Cheap</h4>

                  <ul className="space-y-1.5  overflow-y-auto ml-4">
                    <li className="block px-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group border border-transparent hover:border-slate-700/50">My Orders</li>
                    <li className="block p-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group border border-transparent hover:border-slate-700/50">My Coupons</li>
                    <li className="block p-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group border border-transparent hover:border-slate-700/50">My Coin</li>
                    <li className="block px-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group border border-transparent hover:border-slate-700/50">Delete My Account</li>
                  </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold mb-4 flex items-center space-x-2 text-gray-800">
                  <ArrowDownToLine className="mr-2"></ArrowDownToLine>
                  Download App</h3>
              </div>
              <div className="pb-5">
                <h3 className="text-base font-semibold mb-4 flex items-center space-x-2 text-gray-800">
                  <CalendarClock className="mr-2"></CalendarClock>
                  Customer Service</h3>
              </div>

              </div>
            </div>
        </div>
    );
};

export default MobileSidebar;