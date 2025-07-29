"use client"
import { Calendar, ChartNoAxesColumn, CheckCircle, CircleCheckBig, Clipboard, ShoppingBag, Truck } from "lucide-react"
import Image from "next/image"
import Step from "@/components/Step"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

const OrderSuccessPage = () => {
  const orderId = "AJK1HYY7484BCV"
  const orderDate = "25-11-2023"
  const orderStatus = "Successful"
  const deliveryFee = 200

  const product = {
    name: "Nike Airforce 1",
    quantity: 3,
    color: "White",
    price: 5000,
    image: "/airpods (1).png", // replace with real path
  }

  const total = product.price + deliveryFee

  return (
    <div className="min-h-screen bg-white pb-10 pt-5 px-4 poppins">
      <Step />
      <Separator></Separator>
      <div className="max-w-lg mx-auto bg-white pt-5">
        <div className="flex justify-center mb-5 md:mb-0">   
        </div>
        

        {/* Order Summary Box */}
        <div className="bg-white border rounded-lg p-10 space-y-5 shadow-sm">

          <div className="text-center mb-5">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
          <div className="flex items-center justify-center">
            <CheckCircle className="text-green-500 w-7 h-7" />
          </div>  Payment Successful</h1>
          <p className="text-gray-500 text-sm mt-1">
            Thank you for shopping. Your order has been successfully placed and has been processed for delivery
          </p>
        </div>

          {/* Order Info */}
          <div className="flex gap-3 text-sm text-gray-700 justify-between">
            <div>
              <p className="font-semibold flex items-center gap-1">
                <Calendar size={15}></Calendar>
                Order Date
              </p>
              <p>{orderDate}</p>
            </div>
            <div>
              <p className="font-semibold flex items-center gap-1">
               <Clipboard size={15}></Clipboard> 
                Invoice Id</p>
              <p>{orderId}</p>
            </div>
            
          </div>

          {/* Product */}
          <div className="border-t pt-4">
           <div className="flex justify-between items-center">
             <h3 className="text-sm font-semibold mb-3 text-gray-900">Items Ordered</h3>
            <div className="bg-green-100 px-2 py-1 flex justify-center items-center text-green-600 rounded-full w-20 font-semibold text-[10px]">
              {orderStatus}
            </div>
           </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded bg-gray-100 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={56}
                  height={56}
                  className="object-cover"
                />
              </div>
              <div className="flex-1 text-sm">
                <p className="text-gray-800 font-medium">{product.name}</p>
                <p className="text-gray-500">Quantity: {product.quantity}</p>
                <p className="text-gray-500">Color: {product.color}</p>
              </div>
              <div className="font-semibold text-gray-800">${product.price.toFixed(2)}</div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="border-t pt-4 text-sm text-gray-700 space-y-2">
            <div className="flex justify-between">
              <span>Price</span>
              <span>${product.price}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>${deliveryFee}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 pt-1 border-t">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>

           {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <Link href='/' className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-3 rounded-md font-semibold cursor-pointer hover:bg-[linear-gradient(62,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] transition flex items-center gap-1.5 justify-center">
          <ShoppingBag size={20}></ShoppingBag>
            Continue Shopping
          </Link>
          <button className="border border-gray-300 py-3 rounded-md font-semibold text-gray-700 hover:bg-gray-100 transition flex items-center justify-center gap-2">
            <Truck size={20}></Truck>
            Track Your Order
          </button>
        </div>
        </div>

       
      </div>
    </div>
  )
}

export default OrderSuccessPage
