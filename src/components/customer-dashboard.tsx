"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Package, Truck, MessageSquare, Star, Heart, Coins, CreditCard, Gift, ShoppingCart, Search, Bell, Globe, Shield, ChevronDown, Home, FileText, History, MessageCircle, Users, Headphones, Crown, Award, Cake, Zap, Tag, DollarSign, RefreshCw, ClipboardList } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useSession } from "next-auth/react"

const sidebarItems = [
  {
    title: "My Gadcheap",
    icon: Home,
    isActive: true,
  },
  {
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
    title: "My Assets",
    icon: Coins,
    items: [
      { title: "Coupons", icon: Tag },
      { title: "Coins", icon: Coins },
      { title: "GCpay Account", icon: CreditCard },
    ],
  },
  {
    title: "Favorite",
    icon: Heart,
    items: [
      { title: "Favorite Items", icon: Heart },
      { title: "Favorite Stores", icon: Star },
    ],
  },
  {
    title: "Messages",
    icon: MessageSquare,
    items: [
      { title: "My Messages", icon: MessageCircle },
      { title: "My Contacts", icon: Users },
      { title: "Customer Service", icon: Headphones },
    ],
  },
  {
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
    icon: MessageSquare,
    count: 0,
  },
  {
    title: "Return/Refund",
    icon: RefreshCw,
    count: 0,
  },
]



export function CustomerDashboard() {
  const { data: session, status } = useSession();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-800 text-white px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="text-2xl font-bold text-orange-400">
              Gadcheap.com
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                IP Protection Portal
              </div>
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4" />
                Buyer Protection
              </div>
              <div className="flex items-center gap-1">
                <Headphones className="w-4 h-4" />
                Customer Service
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                Save more
              </div>
              <div className="flex items-center gap-1">
                USD/EN
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Input
                placeholder="I'm shopping for..."
                className="w-80 bg-white text-black pr-12"
              />
              <Button size="sm" className="absolute right-1 top-1 bg-orange-400 hover:bg-orange-500">
                <Search className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <div>
                  <div className="text-sm">Hi, {session?.user?.name}</div>
                  <div className="text-xs text-gray-300">My GadCheap</div>
                </div>
                <ChevronDown className="w-4 h-4" />
              </div>
              
              <Bell className="w-5 h-5" />
              <Heart className="w-5 h-5" />
              
              <div className="flex items-center gap-1">
                <ShoppingCart className="w-5 h-5" />
                <span className="text-sm">Cart</span>
                <Badge className="bg-orange-400 text-black">0</Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Home</span>
            <span>›</span>
            <span>My Gadcheap</span>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-600">
            <User className="w-4 h-4 mr-2" />
            Check Your Affiliate Account
          </Button>
        </div>
      </div>

      <SidebarProvider defaultOpen>
        <div className="flex">
          <Sidebar className="border-r bg-white">
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      {item.items ? (
                        <Collapsible defaultOpen={item.title === "My Orders"}>
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton className={item.isActive ? "bg-orange-50 text-orange-600 border-r-2 border-orange-400" : ""}>
                              <item.icon className="w-4 h-4" />
                              <span>{item.title}</span>
                              <ChevronDown className="ml-auto w-4 h-4" />
                            </SidebarMenuButton>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {item.items.map((subItem) => (
                                <SidebarMenuSubItem key={subItem.title}>
                                  <SidebarMenuSubButton>
                                    <subItem.icon className="w-4 h-4" />
                                    <span>{subItem.title}</span>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </Collapsible>
                      ) : (
                        <SidebarMenuButton className={item.isActive ? "bg-orange-50 text-orange-600 border-r-2 border-orange-400" : ""}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <SidebarInset className="flex-1">
            <main className="p-6">
              {/* Welcome Section */}
              <Card className="mb-6 bg-gradient-to-r from-orange-100 to-yellow-100 border-orange-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-orange-200 rounded-full flex items-center justify-center">
                      <Home className="w-8 h-8 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                        Hello, {session?.user?.name}
                      </h2>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <span>GCmembership Level:</span>
                          <span className="font-medium">V1</span>
                          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                            ?
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Loyalty Score:</span>
                          <span className="font-medium">27</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Store Membership:</span>
                          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                            ?
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* My Benefits */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">My Benefits</CardTitle>
                </CardHeader>
                <CardContent>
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
                </CardContent>
              </Card>

              {/* My Orders */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-semibold">My Orders</CardTitle>
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    View All ›
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-4 mb-8">
                    {orderStatuses.map((status) => (
                      <div key={status.title} className="text-center">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-2 relative">
                          <status.icon className="w-6 h-6 text-gray-600" />
                          {status.count > 0 && (
                            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs">
                              {status.count}
                            </Badge>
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
                </CardContent>
              </Card>
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}
