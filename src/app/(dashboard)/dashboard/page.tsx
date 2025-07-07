"use client"

import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppSelector } from "@/src/store/hooks"

export default function DashboardPage() {
  const { data: session } = useSession()
  const cart = useAppSelector((state) => state.cart)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {session?.user?.name}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Cart Items</CardTitle>
            <CardDescription>Items in your cart</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{cart.itemCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cart Total</CardTitle>
            <CardDescription>Total value of cart</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cart?.total?.toFixed(2) || 35342}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orders</CardTitle>
            <CardDescription>Your recent orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
