// 'use client'

// import { useState } from 'react'

// export default function OrderTracking() {
//   const orderSteps = [
//     { id: 1, title: 'Order Placed', date: 'Feb 20th, 2021', completed: true },
//     { id: 2, title: 'Order Packed', date: 'Feb 20th, 2021', completed: true },
//     { id: 3, title: 'In Transit', date: 'Feb 20th, 2021', completed: true },
//     { id: 4, title: 'Out for delivery', date: 'Feb 20th, 2021', completed: true },
//     { id: 5, title: 'Delivered', date: 'Feb 20th, 2021', completed: true }
//   ]

//   const shipmentHistory = [
//     {
//       title: 'Arriving Today',
//       subtitle: 'Your order will arrive today',
//       date: 'Sat, Aug 21 2022',
//       icon: '📍'
//     },
//     {
//       title: 'Has Been Shipped',
//       subtitle: 'Package is on the way',
//       date: 'Thu, Aug 18 2022',
//       icon: '🚚'
//     },
//     {
//       title: 'Has Been Picked Up',
//       subtitle: 'Package has been picked up',
//       date: 'Thu, Aug 18 2022',
//       icon: '📦'
//     }
//   ]

//   // Calculate progress width
//   const completedSteps = orderSteps.filter(step => step.completed).length
//   const progressWidth = ((completedSteps - 1) / (orderSteps.length - 1)) * 100

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Desktop View */}
//       <div className="hidden md:block">
//         {/* Main Content */}
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           {/* Order Header */}
//           <div className="flex justify-between items-center mb-8">
//             <div className="flex items-center">
//               <button className="mr-4 text-gray-600 hover:text-gray-900">
//                 ← Order Details
//               </button>
//             </div>
//             <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
//               Download Invoice 📄
//             </button>
//           </div>

//           {/* Order Info */}
//           <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
//             <div className="grid grid-cols-3 gap-8 mb-8">
//               <div>
//                 <p className="text-gray-600 text-sm">Order Number</p>
//                 <p className="font-semibold">54879861231</p>
//               </div>
//               <div>
//                 <p className="text-gray-600 text-sm">No of Items</p>
//                 <p className="font-semibold">2 Items</p>
//               </div>
//               <div>
//                 <p className="text-gray-600 text-sm">Status</p>
//                 <p className="font-semibold text-green-600">Delivered</p>
//               </div>
//             </div>

//             {/* Order Tracking */}
//             <div className="mb-8">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold">Order Tracking</h3>
//                 <p className="text-gray-600 text-sm">Tracking ID #1</p>
//               </div>

//               {/* Progress Steps */}
//               <div className="relative mb-12">
//                 <div className="flex justify-between items-center relative">
//                   {/* Progress Line Background */}
//                   <div className="absolute top-6 left-6 right-6 h-1 bg-gray-200 rounded-full"></div>
                  
//                   {/* Animated Progress Line */}
//                   <div 
//                     className="absolute top-6 left-6 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-in-out"
//                     style={{ width: `${progressWidth}%` }}
//                   ></div>

//                   {orderSteps.map((step, index) => (
//                     <div key={step.id} className="flex flex-col items-center relative z-10">
//                       {/* Icon Container */}
//                       <div 
//                         className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-500 ease-in-out transform ${
//                           step.completed 
//                             ? 'bg-blue-500 scale-100 shadow-lg shadow-blue-200' 
//                             : 'bg-gray-300 scale-90'
//                         } ${index === orderSteps.findIndex(s => !s.completed) - 1 ? 'animate-pulse' : ''}`}
//                         style={{ transitionDelay: `${index * 200}ms` }}
//                       >
//                         {/* Icons with smooth transitions */}
//                         <div className={`transition-all duration-300 ${step.completed ? 'text-white scale-110' : 'text-gray-500 scale-100'}`}>
//                           {index === 0 && (
//                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z"/>
//                               <path d="M9 8V17H11V8H9ZM13 8V17H15V8H13Z"/>
//                             </svg>
//                           )}
//                           {index === 1 && (
//                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6Z"/>
//                             </svg>
//                           )}
//                           {index === 2 && (
//                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M18,8C18.91,8 19.75,8.35 20.38,8.97L22,7.35V11H18.65L20.27,9.38C19.91,9.15 19.46,9 19,9A3,3 0 0,0 16,12A3,3 0 0,0 19,15C19.79,15 20.5,14.68 21,14.13L22.24,15.38C21.44,16.19 20.28,16.67 19,16.67A4.33,4.33 0 0,1 14.67,12.33A4.33,4.33 0 0,1 19,8M2,12A5,5 0 0,1 7,7H8.5L6.74,5.26L7.83,4.17L11.66,8L7.83,11.83L6.74,10.74L8.5,9H7A3,3 0 0,0 4,12A3,3 0 0,0 7,15H8V17H7A5,5 0 0,1 2,12Z"/>
//                             </svg>
//                           )}
//                           {index === 3 && (
//                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M3,4A2,2 0 0,0 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8H17V4M3,6H15V15H14.78C14.37,14.39 13.74,14 13,14C12.26,14 11.63,14.39 11.22,15H9.78C9.37,14.39 8.74,14 8,14C7.26,14 6.63,14.39 6.22,15H3M17,10H19.5L21.47,12H17M6,16A1,1 0 0,1 7,17A1,1 0 0,1 6,18A1,1 0 0,1 5,17A1,1 0 0,1 6,16M18,16A1,1 0 0,1 19,17A1,1 0 0,1 18,18A1,1 0 0,1 17,17A1,1 0 0,1 18,16Z"/>
//                             </svg>
//                           )}
//                           {index === 4 && (
//                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/>
//                             </svg>
//                           )}
//                         </div>
//                       </div>
                      
//                       {/* Step Text */}
//                       <div className="text-center">
//                         <p className={`text-sm font-medium transition-colors duration-300 ${
//                           step.completed ? 'text-blue-600' : 'text-gray-500'
//                         }`}>
//                           {step.title}
//                         </p>
//                         <p className={`text-xs transition-colors duration-300 ${
//                           step.completed ? 'text-blue-500' : 'text-gray-400'
//                         }`}>
//                           {step.date}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Items from order */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Items from the order</h3>
//               <div className="border rounded-lg p-4">
//                 <div className="flex justify-between items-center mb-4">
//                   <span className="text-gray-600">Product</span>
//                   <div className="flex space-x-16">
//                     <span className="text-gray-600">Quantity</span>
//                     <span className="text-gray-600">Total</span>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-4">
//                     <div className="w-16 h-16 bg-orange-200 rounded-lg flex items-center justify-center">
//                       <span className="text-2xl">🪑</span>
//                     </div>
//                     <div>
//                       <h4 className="font-semibold">Fabric Sofa</h4>
//                       <p className="text-sm text-gray-600">Sofa</p>
//                       <p className="text-sm text-gray-600">Colour: <span className="text-blue-600">Blue</span></p>
//                       <p className="text-sm text-gray-600">Seating: <span>3-seater</span></p>
//                       <p className="text-sm text-gray-600">Delivery: <span>24th Feb, 2021</span></p>
//                     </div>
//                   </div>
//                   <div className="flex items-center space-x-16">
//                     <span>1</span>
//                     <span className="font-semibold">₹83,000</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile View */}
//       <div className="md:hidden">
//         {/* Map Section */}
//         <div className="relative h-64 bg-gray-200">
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 relative">
//               {/* Tracking line */}
//               <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200">
//                 <path
//                   d="M50 150 Q150 50 250 100"
//                   stroke="#3B82F6"
//                   strokeWidth="3"
//                   fill="none"
//                   strokeDasharray="5,5"
//                   className="animate-pulse"
//                 />
//                 <circle cx="50" cy="150" r="6" fill="#3B82F6" className="animate-pulse" />
//                 <circle cx="250" cy="100" r="6" fill="#3B82F6" className="animate-pulse" />
//               </svg>
              
//               {/* Delivery truck indicator */}
//               <div className="absolute top-16 right-12 bg-gray-800 text-white px-2 py-1 rounded text-xs">
//                 On the way
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Shipment Timeline */}
//         <div className="bg-white p-4">
//           <div className="space-y-4">
//             {shipmentHistory.map((item, index) => (
//               <div key={index} className="flex items-start space-x-3">
//                 <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
//                   <span className="text-sm">{item.icon}</span>
//                 </div>
//                 <div className="flex-1">
//                   <h4 className="font-semibold text-gray-900">{item.title}</h4>
//                   <p className="text-sm text-gray-600">{item.subtitle}</p>
//                   <p className="text-xs text-blue-600 mt-1">{item.date}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* View Details Button */}
//         <div className="p-4">
//           <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }




'use client'

import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function OrderTracking() {
  const orderSteps = [
    { id: 1, title: 'Order Placed', date: 'Feb 20th, 2021', completed: true },
    { id: 2, title: 'Order Packed', date: 'Feb 20th, 2021', completed: true },
    { id: 3, title: 'In Transit', date: 'Feb 20th, 2021', completed: true },
    { id: 4, title: 'Out for delivery', date: 'Feb 20th, 2021', completed: true },
    { id: 5, title: 'Delivered', date: 'Feb 20th, 2021', completed: true }
  ]

  const shipmentHistory = [
    {
      title: 'Arriving Today',
      subtitle: 'Your order will arrive today',
      date: 'Sat, Aug 21 2022',
      icon: '📍'
    },
    {
      title: 'Has Been Shipped',
      subtitle: 'Package is on the way',
      date: 'Thu, Aug 18 2022',
      icon: '🚚'
    },
    {
      title: 'Has Been Picked Up',
      subtitle: 'Package has been picked up',
      date: 'Thu, Aug 18 2022',
      icon: '📦'
    }
  ]

  // Calculate progress width
  const completedSteps = orderSteps.filter(step => step.completed).length
  const progressWidth = ((completedSteps - 1) / (orderSteps.length - 1)) * 100

  return (
    <div className="min-h-screen bg-gray-50 my-5 md:my-0">
      {/* Desktop View */}
      <div className="hidden md:block">
        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Order Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center">
              <button className="mr-4 text-gray-700 hover:text-gray-900 flex font-medium items-center gap-1 cursor-pointer">
                <ArrowLeft size={15}></ArrowLeft> Order Details
              </button>
            </div>
            <button className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-2 rounded-sm ">
              Download Invoice 📄
            </button>
          </div>

          {/* Order Info */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div>
                <p className="text-gray-600 text-sm">Order Number</p>
                <p className="font-semibold">54879861231</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">No of Items</p>
                <p className="font-semibold">2 Items</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Status</p>
                <p className="font-semibold text-green-600">Delivered</p>
              </div>
            </div>

            {/* Order Tracking */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Order Tracking</h3>
                <p className="text-gray-600 text-sm">Tracking ID #1</p>
              </div>

              {/* Progress Steps */}
              <div className="relative mb-12 px-8">
                <div className="flex justify-between items-start relative">
                  {/* Progress Line Background */}
                  <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-300 rounded-full"></div>
                  
                  {/* Animated Progress Line */}
                  <div 
                    className="absolute top-6 left-0 h-0.5 bg-blue-500 rounded-full transition-all duration-1000 ease-in-out"
                    style={{ width: `${progressWidth}%` }}
                  ></div>

                  {orderSteps.map((step, index) => (
                    <div key={step.id} className="flex flex-col items-center relative z-10 flex-1">
                      {/* Icon Container */}
                      <div 
                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all duration-500 ease-in-out ${
                          step.completed 
                            ? 'bg-blue-500' 
                            : 'bg-gray-300'
                        }`}
                        style={{ transitionDelay: `${index * 200}ms` }}
                      >
                        {/* Shopping Cart Icon */}
                        {index === 0 && (
                          <svg className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z"/>
                          </svg>
                        )}
                        
                        {/* Package Icon */}
                        {index === 1 && (
                          <svg className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12,2L2,7L12,12L22,7L12,2M2,17L12,22L22,17L12,12L2,17Z"/>
                          </svg>
                        )}
                        
                        {/* Truck Icon */}
                        {index === 2 && (
                          <svg className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z"/>
                          </svg>
                        )}
                        
                        {/* Delivery Truck Icon */}
                        {index === 3 && (
                          <svg className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3,4A2,2 0 0,0 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8H17V4M3,6H15V15H14.78C14.37,14.39 13.74,14 13,14C12.26,14 11.63,14.39 11.22,15H9.78C9.37,14.39 8.74,14 8,14C7.26,14 6.63,14.39 6.22,15H3M17,10H19.5L21.47,12H17M6,16A1,1 0 0,1 7,17A1,1 0 0,1 6,18A1,1 0 0,1 5,17A1,1 0 0,1 6,16M18,16A1,1 0 0,1 19,17A1,1 0 0,1 18,18A1,1 0 0,1 17,17A1,1 0 0,1 18,16Z"/>
                          </svg>
                        )}
                        
                        {/* House Icon */}
                        {index === 4 && (
                          <svg className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/>
                          </svg>
                        )}
                      </div>
                      
                      {/* Step Text */}
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          {step.title}
                        </p>
                        <p className="text-xs text-gray-600">
                          {step.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Items from order */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Items from the order</h3>
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Product</span>
                  <div className="flex space-x-16">
                    <span className="text-gray-600">Quantity</span>
                    <span className="text-gray-600">Total</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-200 rounded-lg flex items-center justify-center">
                      <Image alt='product' width={100} height={100} src='/p-1.jpg'></Image>
                    </div>
                    <div>
                      <h4 className="font-semibold">Realme Buds 2</h4>
                      <p className="text-sm text-gray-600">Earpods</p>
                      <p className="text-sm text-gray-600">Colour: <span className="text-blue-600">Blue</span></p>
                      <p className="text-sm text-gray-600">Seating: <span>3-seater</span></p>
                      <p className="text-sm text-gray-600">Delivery: <span>24th Feb, 2021</span></p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-16">
                    <span>1</span>
                    <span className="font-semibold">₹83,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        {/* Map Section */}
        <div className="relative h-64 bg-gray-200">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 relative">
              {/* Tracking line */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200">
                <path
                  d="M50 150 Q150 50 250 100"
                  stroke="#3B82F6"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
                <circle cx="50" cy="150" r="6" fill="#3B82F6" className="animate-pulse" />
                <circle cx="250" cy="100" r="6" fill="#3B82F6" className="animate-pulse" />
              </svg>
              
              {/* Delivery truck indicator */}
              <div className="absolute top-16 right-12 bg-gray-800 text-white px-2 py-1 rounded text-xs">
                On the way
              </div>
            </div>
          </div>
        </div>

        {/* Shipment Timeline */}
        <div className="bg-white p-4">
          <div className="space-y-4">
            {shipmentHistory.map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">{item.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                  <p className="text-xs text-blue-600 mt-1">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View Details Button */}
        <div className="p-4">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}
