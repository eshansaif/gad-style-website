import { Home, Package, Calendar, Cake, Headphones, Tag, CreditCard, Box, Truck, MessageSquare, RotateCcw, FileText, Info, Gift } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div>
      <div className="space-y-6">
        <div className='flex justify-between items-center gap-x-5'>
          {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 relative overflow-hidden w-1/3">
          {/* Decorative diamond shape */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 opacity-20">
            <div className="w-32 h-32 bg-blue-300 transform rotate-45 rounded-lg"></div>
          </div>
          
          <div className="flex flex-col justify-center items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-blue-300 rounded-full flex items-center justify-center shadow-lg">
              <Home className="w-7 h-7 text-blue-800" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-3">Hello, Rifat Rahman</h1>
              <div className="space-y-2 text-gray-700">
                <div className=" items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <span>GCmembership Level:</span>
                    <span className="font-semibold text-gray-900">V1</span>
                    <Info className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <span>Loyalty Score:</span>
                    <span className="font-semibold text-gray-900 ml-1">27</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span>Store Membership:</span>
                  <Info className="w-4 h-4 text-gray-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* My Benefits */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-8">My Benefits</h2>
          <div className="grid grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">VIP Sourcing Service</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Special Gift</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Customer Service</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Tag className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">My Coupons</p>
            </div>
          </div>
        </div>
        </div>

        {/* My Orders */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-gray-900">My Orders</h2>
            <button className="text-gray-500 hover:text-gray-700 font-medium">
              View All →
            </button>
          </div>
          
          {/* Order Status Icons */}
          <div className="grid grid-cols-5 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 font-medium">To Pay</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Box className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 font-medium">To ship</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Shipped</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 font-medium">To review</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Return/Refund</p>
            </div>
          </div>

          {/* No recent orders */}
          <div className="text-center py-16 border-t border-gray-100">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg">No recent orders</p>
          </div>
        </div>
      </div>
    </div>
  );
}
