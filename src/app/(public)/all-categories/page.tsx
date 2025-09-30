"use client"

import type React from "react"

import { useState, useEffect } from "react"
import categoriesData from "../../../../data/categories.json"
import Image from "next/image"

interface Subcategory {
  id: string
  name: string
  children: string[]
}

interface Category {
  id: string
  name: string
  subcategories: Subcategory[]
}

interface CategoriesData {
  categories: Category[]
}

const sidebarCategories = [
  "Apparel",
  "Automobiles & Motorcycles",
  "Baby, Kids & Maternity",
  "Bags, Luggage & Accessories",
  "Bags, Shoes & Accs",
  "Cameras & Photo",
  "Cell Phones & Accessories",
  "Computers & Networking",
  "Customized Bags",
  "Gctrading",
  "Electronics",
  "Everything Else",
  "Fashion Accessories",
  "Fashion Collection",
  "Games & Accessories",
  "Hair Products",
  "Health & Beauty",
]

export default function CategoriesPage() {
  const [data, setData] = useState<CategoriesData | null>(null)
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
  const [hoveredSubcategory, setHoveredSubcategory] = useState<string | null>(null)
  const [selectedSidebarCategory, setSelectedSidebarCategory] = useState<string | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setData(categoriesData as CategoriesData)
  }, [])

  const handleSubcategoryHover = (subcategoryId: string, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const viewportWidth = window.innerWidth

    // Calculate tooltip position
    let x = rect.right + 10
    const y = rect.top + rect.height / 2

    // Adjust if tooltip would go off screen
    if (x + 280 > viewportWidth) {
      x = rect.left - 290
    }

    setTooltipPosition({ x, y })
    setHoveredSubcategory(subcategoryId)
  }

  if (!data) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const hoveredSubcategoryData = data.categories
    .flatMap((cat) => cat.subcategories)
    .find((sub) => sub.id === hoveredSubcategory)

  return (
    <div className="min-h-screen bg-gray-50">
     
      <div className="md:max-w-10/12 max-w-11/12 mx-auto py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-xs border p-5 sticky top-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide border-b pb-2">
                ALL CATEGORIES
              </h2>
              <div className="space-y-1">
                {sidebarCategories.map((category, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSidebarCategory(category)}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors cursor-pointer flex gap-1 truncate ${
                      selectedSidebarCategory === category
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Image width={100} height={100} className="w-6 rounded-full" alt="categories" src='/download (6).jpg'></Image>
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 relative">
            {/* <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">All Categories</h1>
            </div> */}

            <div className="bg-white rounded-lg shadow-xs border overflow-hidden">
              {data.categories.map((category, categoryIndex) => (
                <div key={category.id} className="border-b border-gray-100 last:border-b-0">
                  {/* Category Header */}
                  <div
                    className={`p-4 transition-colors cursor-pointer ${
                      hoveredCategory === category.id ? "bg-blue-50" : "hover:bg-blue-25"
                    }`}
                    onMouseEnter={() => setHoveredCategory(category.id)}
                    onMouseLeave={() => {
                      setHoveredCategory(null)
                      setHoveredSubcategory(null)
                    }}
                  >
                    <h2 className="text-lg font-semibold text-blue-600 mb-3 flex items-center gap-1">
                      <Image width={100} height={100} className="w-6 rounded-full" alt="categories" src='/download (6).jpg'></Image>
                      {category.name}</h2>

                    {/* Subcategories Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8">
                      {category.subcategories.map((subcategory) => (
                        <div key={subcategory.id} className="relative">
                          <a
                            href="#"
                            className="text-gray-600 hover:text-blue-800 text-sm transition-colors block py-1 hover:underline"
                            onMouseEnter={(e) => handleSubcategoryHover(subcategory.id, e)}
                            onMouseLeave={(e) => {
                              // Add a small delay to allow moving to tooltip
                              setTimeout(() => {
                                if (!e.relatedTarget?.closest(".fixed.z-50")) {
                                  setHoveredSubcategory(null)
                                }
                              }, 100)
                            }}
                          >
                            {subcategory.name}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            {/* <div className="text-center mt-8">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Load More Categories
              </button>
            </div> */}
          </div>
        </div>
      </div>

      {/* Children Categories Tooltip */}
      {hoveredSubcategory && hoveredSubcategoryData && (
        <div
          className="fixed z-50 w-72 bg-white border border-gray-200 rounded-lg shadow-xl p-4"
          style={{
            left: tooltipPosition.x,
            top: tooltipPosition.y,
            transform: "translateY(-50%)",
          }}
          onMouseEnter={() => setHoveredSubcategory(hoveredSubcategory)}
          onMouseLeave={() => setHoveredSubcategory(null)}
        >
          <h4 className="font-semibold text-blue-700 mb-2 text-sm border-b border-blue-100 pb-1">
            {hoveredSubcategoryData.name}
          </h4>
          <div className="space-y-1 max-h-48 overflow-y-auto">
            {hoveredSubcategoryData.children.map((child, index) => (
              <a
                key={index}
                href="#"
                className="block text-xs text-gray-600 hover:text-blue-600 transition-colors py-1 px-2 rounded hover:bg-blue-50 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault()
                  console.log("Clicked child category:", child)
                  // Add your navigation logic here
                }}
              >
                {child}
              </a>
            ))}
          </div>
          {/* Tooltip Arrow */}
          <div className="absolute top-1/2 -left-2 transform -translate-y-1/2">
            <div className="w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-white"></div>
            <div className="absolute top-1/2 -left-1 transform -translate-y-1/2">
              <div className="w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-gray-200"></div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-300">© 2024 Gadcheap. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
