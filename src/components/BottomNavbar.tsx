"use client";

import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import {
  Grid3X3,
  Smartphone,
  Shirt,
  Home,
  Dumbbell,
  Car,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import AllCategoriesMegaMenu from "./AllCategoriesMenu";
import Image from "next/image";

// Static megamenu data
const megaMenuData = [
  {
    id: 1,
    name: "Electronics & Tech",
    icon: Smartphone,
    color: "text-blue-400",
    subcategories: [
      {
        title: "Mobile & Tablets",
        items: [
          "Smartphones",
          "Tablets",
          "Phone Cases",
          "Screen Protectors",
          "Power Banks",
        ],
      },
      {
        title: "Computers",
        items: ["Laptops", "Desktops", "Monitors", "Keyboards", "Mouse"],
      },
      {
        title: "Audio & Video",
        items: [
          "Headphones",
          "Speakers",
          "Cameras",
          "TV & Streaming",
          "Gaming",
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Fashion & Style",
    icon: Shirt,
    color: "text-pink-400",
    subcategories: [
      {
        title: "Men's Fashion",
        items: ["Shirts", "Pants", "Shoes", "Accessories", "Watches"],
      },
      {
        title: "Women's Fashion",
        items: ["Dresses", "Tops", "Bottoms", "Shoes", "Jewelry"],
      },
      {
        title: "Kids & Baby",
        items: [
          "Boys Clothing",
          "Girls Clothing",
          "Baby Essentials",
          "Toys",
          "School Supplies",
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Home & Living",
    icon: Home,
    color: "text-green-400",
    subcategories: [
      {
        title: "Furniture",
        items: ["Sofas", "Beds", "Tables", "Chairs", "Storage"],
      },
      {
        title: "Kitchen & Dining",
        items: ["Cookware", "Appliances", "Dinnerware", "Storage", "Gadgets"],
      },
      {
        title: "Decor & Garden",
        items: ["Wall Art", "Lighting", "Plants", "Garden Tools", "Outdoor"],
      },
    ],
  },
  {
    id: 4,
    name: "Health & Beauty",
    icon: Stethoscope,
    color: "text-purple-400",
    subcategories: [
      {
        title: "Personal Care",
        items: [
          "Skincare",
          "Hair Care",
          "Oral Care",
          "Body Care",
          "Fragrances",
        ],
      },
      {
        title: "Health & Wellness",
        items: [
          "Vitamins",
          "Fitness",
          "Medical Supplies",
          "Mental Health",
          "Nutrition",
        ],
      },
      {
        title: "Beauty & Makeup",
        items: [
          "Face Makeup",
          "Eye Makeup",
          "Lip Products",
          "Tools",
          "Nail Care",
        ],
      },
    ],
  },
  {
    id: 5,
    name: "Sports & Outdoors",
    icon: Dumbbell,
    color: "text-orange-400",
    subcategories: [
      {
        title: "Fitness",
        items: ["Gym Equipment", "Yoga", "Running", "Cycling", "Swimming"],
      },
      {
        title: "Outdoor Sports",
        items: ["Camping", "Hiking", "Fishing", "Hunting", "Water Sports"],
      },
      {
        title: "Team Sports",
        items: ["Football", "Basketball", "Soccer", "Baseball", "Tennis"],
      },
    ],
  },
  {
    id: 6,
    name: "Automotive",
    icon: Car,
    color: "text-red-400",
    subcategories: [
      {
        title: "Car Care",
        items: [
          "Cleaning",
          "Maintenance",
          "Tools",
          "Accessories",
          "Electronics",
        ],
      },
      {
        title: "Parts & Components",
        items: ["Engine Parts", "Brakes", "Tires", "Lights", "Interior"],
      },
      {
        title: "Motorcycle",
        items: ["Helmets", "Gear", "Parts", "Accessories", "Maintenance"],
      },
    ],
  },
];

interface nav_items {
  id: number;
  name: string;
  link: string;
  icon_path: string | null;
  status: number;
  sort_order: number;
  header_id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
}

interface headers {
  id: number;
  user_id: number;
  bg_color: string;
  status: number;
  created_at: string;
  updated_at: string;
  nav_items: nav_items[]
}

interface ApiResponse {
  success : boolean;
  headers : headers[];
}

interface Props {
  data : Promise<ApiResponse>
}

const BottomNavbar = ({ data } : Props) => {
  const categoryRef = useRef<HTMLDivElement | null>(null);
  const [showCategory, setShowCategory] = useState(false);
  const menuItems = use(data);

  const handleCategoryClose = (event : MouseEvent) => {
    if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
      setShowCategory(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleCategoryClose);
    return () => document.removeEventListener("click", handleCategoryClose);
  }, []);


  return (
    <div>
      {/* Desktop Category Navigation - Hidden on mobile */}
      <div className="hidden lg:block bg-black backdrop-blur-sm border-b border-slate-700/50 relative inset-0">
        <div className="w-10/12 relative mx-auto">
          <div className="flex items-center gap-0 py-1">
            {/* All Categories Dropdown */}
            <div className="relative">
              <AllCategoriesMegaMenu></AllCategoriesMegaMenu>

              {/* Megamenu Dropdown */}
              {showCategory && (
                <div className="absolute top-full left-0 mt-2 w-[80vw] max-h-[80vh] bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 overflow-hidden animate-in slide-in-from-top-2 duration-300 z-[99999]">
                  <div className="p-6 max-h-[80vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/50">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Grid3X3 size={20} className="text-cyan-400" />
                        Shop by Category
                      </h3>
                      <Link
                        href="/categories"
                        onClick={() => setShowCategory(false)}
                        className="text-sm text-cyan-400 hover:text-white transition-colors duration-200 flex items-center gap-1"
                      >
                        View All <ArrowRight size={14} />
                      </Link>
                    </div>

                    {/* Megamenu Grid */}
                    <div className="grid grid-cols-3 gap-6">
                      {megaMenuData.map((category) => (
                        <div key={category.id} className="space-y-4">
                          {/* Category Header */}
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-700/30 border border-slate-600/30">
                            <div
                              className={`p-2 rounded-lg bg-slate-700/50 ${category.color}`}
                            >
                              <category.icon size={18} />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white text-sm">
                                {category.name}
                              </h4>
                              <p className="text-xs text-slate-400">
                                Explore all items
                              </p>
                            </div>
                          </div>

                          {/* Subcategories */}
                          <div className="space-y-3">
                            {category.subcategories.map(
                              (subcategory, subIdx) => (
                                <div key={subIdx} className="space-y-2">
                                  <h5 className="font-medium text-slate-300 text-xs uppercase tracking-wide border-b border-slate-700/50 pb-1">
                                    {subcategory.title}
                                  </h5>
                                  <div className="space-y-1">
                                    {subcategory.items
                                      .slice(0, 4)
                                      .map((item, itemIdx) => (
                                        <Link
                                          key={itemIdx}
                                          href={`/category/${encodeURIComponent(
                                            item
                                              .toLowerCase()
                                              .replace(/\s+/g, "-")
                                          )}`}
                                          onClick={() => setShowCategory(false)}
                                          className="block text-xs text-slate-400 hover:text-cyan-400 hover:translate-x-1 transition-all duration-200 py-1"
                                        >
                                          {item}
                                        </Link>
                                      ))}
                                    {subcategory.items.length > 4 && (
                                      <Link
                                        href={`/category/${encodeURIComponent(
                                          subcategory.title
                                            .toLowerCase()
                                            .replace(/\s+/g, "-")
                                        )}`}
                                        onClick={() => setShowCategory(false)}
                                        className="block text-xs text-cyan-400 hover:text-white transition-colors duration-200 py-1 font-medium"
                                      >
                                        +{subcategory.items.length - 4} more
                                      </Link>
                                    )}
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Featured Categories Footer */}
                    <div className="mt-6 pt-4 border-t border-slate-700/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-slate-400">
                            Popular:
                          </span>
                          <div className="flex items-center gap-2">
                            {["Electronics", "Fashion", "Home", "Beauty"].map(
                              (tag, idx) => (
                                <Link
                                  key={idx}
                                  href={`/category/${tag.toLowerCase()}`}
                                  onClick={() => setShowCategory(false)}
                                  className="px-3 py-1 text-xs bg-slate-700/50 hover:bg-blue-600/20 text-slate-300 hover:text-cyan-400 rounded-full transition-all duration-200 border border-slate-600/30 hover:border-blue-500/30"
                                >
                                  {tag}
                                </Link>
                              )
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-slate-500">
                          {megaMenuData.reduce(
                            (acc, cat) =>
                              acc +
                              cat.subcategories.reduce(
                                (subAcc, sub) => subAcc + sub.items.length,
                                0
                              ),
                            0
                          )}
                          + Products
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-3">
              {menuItems &&
                menuItems.headers.length &&
                menuItems.headers[0].nav_items &&
                menuItems.headers[0].nav_items.length &&
                menuItems.headers[0].nav_items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item?.link ?? "#"}
                    className={`text-slate-300  font-semibold transition-all duration-300 relative group flex items-center gap-2 px-3 py-2 rounded-lg border border-transparent hover:border-slate-600/30`}
                  >
                    {item?.icon_path && (
                      <Image
                        src={item?.icon_path}
                        alt="icon"
                        width={20}
                        height={20}
                      />
                    )}

                    <span className="relative text-sm">{item.name}</span>
                    <div
                      className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r to-transparent group-hover:w-full transition-all duration-300`}
                    ></div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomNavbar;
