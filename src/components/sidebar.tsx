"use client"

import { useState } from "react"
import { Home, Package, Truck, History, Star, FileText, Coins, Tag, CreditCard, Heart, MessageCircle, Users, Headphones, Crown, ShoppingCart, ChevronDown, ChevronRight } from 'lucide-react'

const sidebarItems = [
  {
    id: "my-gadcheap",
    title: "My Gadcheap",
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
      { title: "DHpay Account", icon: CreditCard },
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

export default function GadcheapSidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>(["my-orders"])

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto">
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
            >
              <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="flex-1 text-sm font-medium">{item.title}</span>
              {item.items && (
                <div className="transition-transform duration-200 ease-in-out">
                  {expandedItems.includes(item.id) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </div>
              )}
            </div>

            {/* Submenu Items */}
            {item.items && (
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
  )
}
