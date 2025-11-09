"use client"

import { useState } from "react"
import { Home, Package, Truck, History, Star, FileText, Coins, Tag, CreditCard, Heart, MessageCircle, Users, Headphones, Crown, ShoppingCart, ChevronDown, ChevronRight, Menu, X, Award, Cake, Zap, DollarSign, RefreshCw, ClipboardList } from 'lucide-react'
import { useSession } from "next-auth/react"

const sidebarItems = [
  {
    id: "my-gc",
    title: "My GadCheap",
    icon: Home,
    isActive: true,
  },
  {
    id: "my-orders",
    title: "My Orders",
    icon: Package,
    items: [
      { title: "Orders", icon: ShoppingCart },
      { title: "Order Tracking", icon: Truck },
      { title: "Purchase History", icon: History },
      { title: "Reviews", icon: Star },
      { title: "Buying Request", icon: FileText },
    ],
  },
  {
    id: "my-assets",
    title: "My Assets",
    icon: Coins,
    items: [
      { title: "Coupons", icon: Tag },
      { title: "Coins", icon: Coins },
      { title: "GCpay Account", icon: CreditCard },
    ],
  },
  {
    id: "favorite",
    title: "Favorite",
    icon: Heart,
    items: [
      { title: "Favorite Items", icon: Heart },
      { title: "Favorite Stores", icon: Star },
    ],
  },
  {
    id: "messages",
    title: "Messages",
    icon: MessageCircle,
    items: [
      { title: "My Messages", icon: MessageCircle },
      { title: "My Contacts", icon: Users },
      { title: "Customer Service", icon: Headphones },
    ],
  },
  {
    id: "GCmembership",
    title: "GCmembership",
    icon: Crown,
    items: [
      { title: "GCmembership", icon: Crown },
    ],
  },
]

const benefits = [
  {
    title: "VIP Sourcing Service",
    icon: Award,
  },
  {
    title: "GCInsiders Exclusive",
    icon: Star,
  },
  {
    title: "Birthday Gift",
    icon: Cake,
  },
  {
    title: "Enhanced Customer Service",
    icon: Headphones,
  },
  {
    title: "Insider Coupons",
    icon: Tag,
  },
]

const orderStatuses = [
  {
    title: "To Pay",
    icon: DollarSign,
    count: 0,
  },
  {
    title: "To ship",
    icon: Package,
    count: 0,
  },
  {
    title: "Shipped",
    icon: Truck,
    count: 0,
  },
  {
    title: "To review",
    icon: MessageCircle,
    count: 0,
  },
  {
    title: "Return/Refund",
    icon: RefreshCw,
    count: 0,
  },
]

export default function GadCheapDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>(["my-orders"])
 const { data: session, status } = useSession();

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  const toggleExpanded = (itemId: string) => {
    if (sidebarCollapsed) return
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`
          bg-white border-r border-gray-200 h-screen overflow-y-auto transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? 'w-16' : 'w-64'}
        `}
      >
        {/* Sidebar Header with Toggle */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            {sidebarCollapsed ? (
              <Menu className="w-5 h-5 text-gray-600" />
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-sm font-medium text-gray-800">Menu</span>
                <X className="w-5 h-5 text-gray-600" />
              </div>
            )}
          </button>
        </div>

        {/* Sidebar Items */}
        <div className="py-4">
          {sidebarItems.map((item) => (
            <div key={item.id} className="mb-1">
              {/* Main Menu Item */}
              <div
                className={`
                  flex items-center px-4 py-3 cursor-pointer transition-all duration-200 ease-in-out
                  ${item.isActive 
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-400' 
                    : 'text-gray-700 hover:bg-gray-50'
                  }
                `}
                onClick={() => item.items && toggleExpanded(item.id)}
                title={sidebarCollapsed ? item.title : ''}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1 text-sm font-medium ml-3">{item.title}</span>
                    {item.items && (
                      <div className="transition-transform duration-200 ease-in-out">
                        {expandedItems.includes(item.id) ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Submenu Items */}
              {item.items && !sidebarCollapsed && (
                <div
                  className={`
                    overflow-hidden transition-all duration-300 ease-in-out
                    ${expandedItems.includes(item.id) 
                      ? 'max-h-96 opacity-100' 
                      : 'max-h-0 opacity-0'
                    }
                  `}
                >
                  <div className="ml-4 border-l border-gray-200">
                    {item.items.map((subItem, index) => (
                      <div
                        key={subItem.title}
                        className={`
                          flex items-center px-4 py-2 cursor-pointer text-gray-600 hover:text-gray-900 hover:bg-gray-50
                          transition-all duration-200 ease-in-out
                          transform
                          ${expandedItems.includes(item.id) 
                            ? 'translate-x-0 opacity-100' 
                            : '-translate-x-2 opacity-0'
                          }
                        `}
                        style={{
                          transitionDelay: expandedItems.includes(item.id) 
                            ? `${index * 50}ms` 
                            : '0ms'
                        }}
                      >
                        <subItem.icon className="w-4 h-4 mr-3 flex-shrink-0" />
                        <span className="text-sm">{subItem.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 transition-all duration-300 ease-in-out">
        <div className="p-6">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-blue-100 to-yellow-100 border border-blue-200 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">
                <Home className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Hello, Rifat Rahman
                </h2>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <span>GCmembership Level:</span>
                    <span className="font-medium">V1</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      ?
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Loyalty Score:</span>
                    <span className="font-medium">27</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Store Membership:</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      ?
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* My Benefits */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">My Benefits</h3>
            <div className="grid grid-cols-5 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <benefit.icon className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-xs text-gray-600">{benefit.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* My Orders */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">My Orders</h3>
              <button className="text-blue-600 text-sm hover:text-blue-800 transition-colors">
                View All ›
              </button>
            </div>
            
            <div className="grid grid-cols-5 gap-4 mb-8">
              {orderStatuses.map((status) => (
                <div key={status.title} className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-2 relative">
                    <status.icon className="w-6 h-6 text-gray-600" />
                    {status.count > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {status.count}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">{status.title}</p>
                </div>
              ))}
            </div>

            {/* No Orders State */}
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">No recent orders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
