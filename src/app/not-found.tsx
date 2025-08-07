import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from 'lucide-react'
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-blue-50">
      {/* Main 404 Section */}
      <div className="flex flex-col items-center justify-center px-4 pt-16 pb-7 text-center">
        {/* 404 Speech Bubble */}
        <div className="relative mb-8">
          <div className="bg-blue-500 text-white px-8 py-4 rounded-2xl text-6xl font-bold shadow-lg">
            404
          </div>
          {/* Speech bubble tail */}
          <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[15px] border-t-blue-500"></div>
          {/* Dotted line */}
          <div className="absolute -bottom-8 left-12 w-16 h-8 border-l-2 border-dotted border-gray-400"></div>
        </div>

        {/* OOPS Text with Dog */}
        <div className="relative mb-8">
          <h1 className="text-6xl md:text-8xl font-black text-gray-800 tracking-wider">
            O
            <span className="relative inline-block">
              <span className="text-gray-800">O</span>
              {/* Dog Character */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full relative">
                  {/* Dog face */}
                  <div className="absolute inset-2 bg-blue-400 rounded-full">
                    {/* Eyes */}
                    <div className="absolute top-2 left-2 w-2 h-2 bg-white rounded-full"></div>
                    <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full"></div>
                    {/* Nose */}
                    <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                  </div>
                  {/* Ears */}
                  <div className="absolute -top-2 -left-1 w-4 h-6 bg-blue-600 rounded-full transform -rotate-45"></div>
                  <div className="absolute -top-2 -right-1 w-4 h-6 bg-blue-600 rounded-full transform rotate-45"></div>
                </div>
              </div>
            </span>
            PS!
          </h1>
        </div>

        {/* Page Not Found Text */}
        <h2 className="text-xl md:text-2xl font-semibold text-gray-600 mb-5 tracking-wider poppins">
          PAGE NOT FOUND
        </h2>

        {/* Back to Home Button */}
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-16 py-2 text-base rounded-lg shadow-lg">
          <Link href="/">
            Back to Home
          </Link>
        </button>
      </div>

      {/* Search Section */}
      <div className="bg-gray-200 pb-16 pt-4 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl md:text-4xl font-bold text-gray-800 mb-8">
            Looking for something else?
          </h3>

          {/* Search Bar */}
          <div className="flex max-w-md mx-auto mb-8 gap-1">
            <Input
              type="text"
              placeholder="Search for products..."
              className="flex-1 px-5 py-3.5 text-lg border-0 bg-white shadow-sm rounded-l-sm focus:ring-2 focus:ring-blue-500"
            />
            <Button className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-r-lg shadow-sm">
              <Search className="w-5 h-5" />
            </Button>
          </div>

          {/* Category Tags */}
          <div className="flex flex-wrap justify-center gap-4">
            {['smartphone', 'tablet', 'controller', 'furniture', 'laptop', 'playstation'].map((category) => (
              <Link
                key={category}
                href={`/category/${category}`}
                className="px-4 py-2 bg-white text-gray-700 rounded-full shadow-sm hover:shadow-md hover:bg-blue-50 transition-all duration-200 text-sm font-medium"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
