"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Home, Package, User, Heart, ShoppingCart, CreditCard, Coins, MessageSquare, Star, Gift, Settings, ChevronDown, ChevronUp } from 'lucide-react';
import Image from "next/image";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['orders']);
  const pathname = usePathname();

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const navSections = [
    {
      id: 'GadCheap',
      title: 'My GadCheap',
      icon: Home,
      href: '/dashboard',
      isActive: pathname === '/dashboard',
      color: 'text-blue-600'
    },
    {
      id: 'orders',
      title: 'My Orders',
      icon: Package,
      expandable: true,
      items: [
        { title: 'Orders', href: '/dashboard/orders', isActive: pathname === '/dashboard/orders' },
        { title: 'Order Tracking', href: '/dashboard/tracking', isActive: pathname === '/dashboard/tracking' },
        { title: 'Purchase History', href: '/dashboard/history', isActive: pathname === '/dashboard/history' },
        { title: 'Reviews', href: '/dashboard/reviews', isActive: pathname === '/dashboard/reviews' },
        { title: 'Buying Request', href: '/dashboard/buying-request', isActive: pathname === '/dashboard/buying-request' }
      ]
    },
    {
      id: 'assets',
      title: 'My Assets',
      icon: CreditCard,
      expandable: true,
      items: [
        { title: 'Coupons', href: '/dashboard/coupons', isActive: pathname === '/dashboard/coupons' },
        { title: 'Coins', href: '/dashboard/coins', isActive: pathname === '/dashboard/coins' },
        { title: 'DHpay Account', href: '/dashboard/dhpay', isActive: pathname === '/dashboard/dhpay' }
      ]
    },
    {
      id: 'favorite',
      title: 'Favorite',
      icon: Heart,
      expandable: true,
      items: [
        { title: 'Favorite Items', href: '/dashboard/wishlist', isActive: pathname === '/dashboard/wishlist' },
        { title: 'Favorite Stores', href: '/dashboard/stores', isActive: pathname === '/dashboard/stores' }
      ]
    },
    {
      id: 'messages',
      title: 'Messages',
      icon: MessageSquare,
      expandable: true,
      items: [
        { title: 'My Messages', href: '/dashboard/messages', isActive: pathname === '/dashboard/messages' },
        { title: 'My Contacts', href: '/dashboard/contacts', isActive: pathname === '/dashboard/contacts' },
        { title: 'Customer Service', href: '/dashboard/support', isActive: pathname === '/dashboard/support' }
      ]
    },
    {
      id: 'membership',
      title: 'GCmembership',
      icon: Star,
      href: '/dashboard/membership',
      isActive: pathname === '/dashboard/membership'
    }
  ];

  return (
    <div className="bg-gray-50">
    <ProtectedRoute>
        <div className="flex h-screen w-11/12 mx-auto ">
      {/* Sidebar */}
      <aside
        className={`bg-white rounded-xl my-5 border-r border-gray-200 transition-all duration-300 ease-in-out ${
          isCollapsed ? "w-16" : "w-72"
        }`}
      >
        {/* Collapse Toggle */}
        <div className="flex justify-between p-3 px-5 border-b border-gray-100">

            {
                !isCollapsed ? <Image alt="logo" width={100} height={100} src='/gadcheap-02.png'></Image> : 

                <Image alt="logo" width={30} height={30} src='/gadcheap-07.png'></Image>
            }
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            
            {isCollapsed ? (
              <ChevronRight size={16} className="text-gray-600" />
            ) : (
              <ChevronLeft size={16} className="text-gray-600" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="py-2">
          {navSections.map((section) => {
            const Icon = section.icon;
            const isExpanded = expandedSections.includes(section.id);
            const hasActiveChild = section.items?.some(item => item.isActive);

            return (
              <div key={section.id} className="mb-1">
                {section.expandable ? (
                  <>
                    <button
                      onClick={() => toggleSection(section.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 ${
                        hasActiveChild ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon 
                          size={18} 
                          className={`${
                            hasActiveChild ? 'text-blue-600' : 'text-gray-600'
                          }`} 
                        />
                        {!isCollapsed && (
                          <span className={`text-sm font-medium ${
                            hasActiveChild ? 'text-blue-600' : 'text-gray-700'
                          }`}>
                            {section.title}
                          </span>
                        )}
                      </div>
                      {!isCollapsed && (
                        <div className="text-gray-400">
                          {isExpanded ? (
                           <>
                            <ChevronUp size={16} />
                           </>
                          ) : (
                            <ChevronDown size={16} />
                          )}
                        </div>
                      )}
                    </button>

                    {/* Submenu */}
                    <div
  className={`bg-gray-50 overflow-hidden transition-[max-height] duration-500 ease-in-out ${
    isExpanded && !isCollapsed ? 'max-h-96' : 'max-h-0'
  }`}
>
  {section.items?.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={`block px-12 py-2 text-sm transition-colors duration-200 ${
        item.isActive
          ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-500'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
    >
      {item.title}
    </Link>
  ))}
</div>

                  </>
                ) : (
                  <Link
                    href={section.href!}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors duration-200 ${
                      section.isActive
                        ? 'bg-blue-50 border-r-2 border-blue-500 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon 
                      size={18} 
                      className={section.isActive ? 'text-blue-600' : 'text-gray-600'} 
                    />
                    {!isCollapsed && (
                      <span className={`text-sm font-medium ${
                        section.isActive ? 'text-blue-600' : 'text-gray-700'
                      }`}>
                        {section.title}
                      </span>
                    )}
                  </Link>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="relative group">
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 top-0">
                      {section.title}
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto no-scrollbar">
        {/* Top Header */}
        {/* <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <nav className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Link href="/" className="hover:text-blue-600">Home</Link>
                <span>›</span>
                <span className="text-gray-900">My GadCheap</span>
              </nav>
              <h1 className="text-xl font-semibold text-gray-900">
                {navSections.find(section => section.isActive)?.title || 
                 navSections.find(section => section.items?.some(item => item.isActive))?.title ||
                 'Dashboard'}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm text-gray-600 hover:text-blue-600 flex items-center gap-1">
                <User size={16} />
                Check Your Affiliate Account
              </button>
            </div>
          </div>
        </header> */}

        {/* Page content */}
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
    </ProtectedRoute>
    
    </div>
  );
}
