"use client"
import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ShoppingCart, Heart, User2 } from 'lucide-react'

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`h-full bg-white border-r transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} relative`}>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-5 bg-white border rounded-full shadow p-1 z-10"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      <div className="p-4">
        <h2 className={`text-xl font-bold mb-6 transition-opacity ${collapsed ? 'opacity-0' : 'opacity-100'}`}>
          My Gadcheap
        </h2>

        <nav className="flex flex-col gap-3">
          <LinkItem icon={<ShoppingCart size={20} />} text="Orders" collapsed={collapsed} href="/dashboard/orders" />
          <LinkItem icon={<Heart size={20} />} text="Favorites" collapsed={collapsed} href="/dashboard/favorites" />
          <LinkItem icon={<User2 size={20} />} text="Account" collapsed={collapsed} href="/dashboard/account" />
        </nav>
      </div>
    </aside>
  )
}

const LinkItem = ({ icon, text, href, collapsed }) => (
  <Link href={href} className="flex items-center gap-3 px-2 py-2 rounded hover:bg-gray-100 transition">
    {icon}
    {!collapsed && <span>{text}</span>}
  </Link>
)

export default Sidebar
