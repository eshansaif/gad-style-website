"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Gift, Home, Shirt, Headphones, Dumbbell, Sparkles, Grid3X3, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

type CategoryItem = {
  name: string
  image: string
}

type SubcategoryItem = {
  name: string
  image: string
}

type Subcategory = {
  id: string
  name: string
  items: SubcategoryItem[]
}

type Category = {
  id: string
  name: string
  icon: React.ElementType
  items: CategoryItem[]
  subcategories: Subcategory[]
}

const CATEGORIES: Category[] = [
  {
    id: "apparel",
    name: "Apparel & Accessories",
    icon: Shirt,
    items: [
      { name: "Men's Shirts", image: "/placeholder.svg?height=160&width=160" },
      { name: "Hoodies", image: "/placeholder.svg?height=160&width=160" },
      { name: "Men's T-Shirts", image: "/placeholder.svg?height=160&width=160" },
      { name: "T‑Shirt", image: "/placeholder.svg?height=160&width=160" },
      { name: "Shirt", image: "/placeholder.svg?height=160&width=160" },
      { name: "Polo Shirts", image: "/placeholder.svg?height=160&width=160" },
      { name: "Men's Polo Shirts", image: "/placeholder.svg?height=160&width=160" },
      { name: "Fishing Shirt", image: "/placeholder.svg?height=160&width=160" },
      { name: "Sport T‑shirt", image: "/placeholder.svg?height=160&width=160" },
      { name: "Boys Shirts", image: "/placeholder.svg?height=160&width=160" },
      { name: "Plus Size Men's Shirts", image: "/placeholder.svg?height=160&width=160" },
      { name: "Buttons", image: "/placeholder.svg?height=160&width=160" },
    ],
    subcategories: [
      {
        id: "garment-processing",
        name: "Garment & Processing Accessories",
        items: [
          { name: "Patches", image: "/placeholder.svg?height=160&width=160" },
          { name: "Sewing Needles", image: "/placeholder.svg?height=160&width=160" },
          { name: "Cords", image: "/placeholder.svg?height=160&width=160" },
          { name: "Stoppers", image: "/placeholder.svg?height=160&width=160" },
          { name: "Garment Beads", image: "/placeholder.svg?height=160&width=160" },
          { name: "Zipper Sliders", image: "/placeholder.svg?height=160&width=160" },
          { name: "Tailor's Scissors", image: "/placeholder.svg?height=160&width=160" },
          { name: "Fabric Glue", image: "/placeholder.svg?height=160&width=160" },
          { name: "Measuring Tape", image: "/placeholder.svg?height=160&width=160" },
          { name: "Thimbles", image: "/placeholder.svg?height=160&width=160" },
          { name: "Pin Cushions", image: "/placeholder.svg?height=160&width=160" },
          { name: "Seam Rippers", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
      {
        id: "other-apparel",
        name: "Other Apparel&Accessories",
        items: [
          { name: "Belts", image: "/placeholder.svg?height=160&width=160" },
          { name: "Scarves", image: "/placeholder.svg?height=160&width=160" },
          { name: "Hats", image: "/placeholder.svg?height=160&width=160" },
          { name: "Gloves", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
      {
        id: "mens-clothing",
        name: "Men's Clothing",
        items: [
          { name: "Suits", image: "/placeholder.svg?height=160&width=160" },
          { name: "Jackets", image: "/placeholder.svg?height=160&width=160" },
          { name: "Pants", image: "/placeholder.svg?height=160&width=160" },
          { name: "Shorts", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
      {
        id: "underwear-sleepwear",
        name: "Underwear & Sleepwear",
        items: [
          { name: "Boxers", image: "/placeholder.svg?height=160&width=160" },
          { name: "Briefs", image: "/placeholder.svg?height=160&width=160" },
          { name: "Pajamas", image: "/placeholder.svg?height=160&width=160" },
          { name: "Robes", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
      {
        id: "sportswear",
        name: "Sportswear",
        items: [
          { name: "Athletic Shirts", image: "/placeholder.svg?height=160&width=160" },
          { name: "Track Pants", image: "/placeholder.svg?height=160&width=160" },
          { name: "Sports Shorts", image: "/placeholder.svg?height=160&width=160" },
          { name: "Jerseys", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
      {
        id: "accessories",
        name: "Accessories",
        items: [
          { name: "Watches", image: "/placeholder.svg?height=160&width=160" },
          { name: "Sunglasses", image: "/placeholder.svg?height=160&width=160" },
          { name: "Jewelry", image: "/placeholder.svg?height=160&width=160" },
          { name: "Bags", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
    ],
  },
  {
    id: "gifts",
    name: "Gifts & Crafts",
    icon: Gift,
    items: [
      { name: "Keychains", image: "/placeholder.svg?height=160&width=160" },
      { name: "Handmade Cards", image: "/placeholder.svg?height=160&width=160" },
      { name: "Candles", image: "/placeholder.svg?height=160&width=160" },
      { name: "Photo Frames", image: "/placeholder.svg?height=160&width=160" },
      { name: "Decor Figures", image: "/placeholder.svg?height=160&width=160" },
      { name: "Gift Boxes", image: "/placeholder.svg?height=160&width=160" },
      { name: "Ribbons", image: "/placeholder.svg?height=160&width=160" },
      { name: "Party Hats", image: "/placeholder.svg?height=160&width=160" },
      { name: "Wrapping Paper", image: "/placeholder.svg?height=160&width=160" },
      { name: "DIY Kits", image: "/placeholder.svg?height=160&width=160" },
      { name: "Scrapbook", image: "/placeholder.svg?height=160&width=160" },
      { name: "Stickers", image: "/placeholder.svg?height=160&width=160" },
    ],
    subcategories: [
      {
        id: "craft-supplies",
        name: "Craft Supplies",
        items: [
          { name: "Paints", image: "/placeholder.svg?height=160&width=160" },
          { name: "Brushes", image: "/placeholder.svg?height=160&width=160" },
          { name: "Glue", image: "/placeholder.svg?height=160&width=160" },
          { name: "Scissors", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
    ],
  },
  {
    id: "electronics",
    name: "Consumer Electronics",
    icon: Headphones,
    items: [
      { name: "Headphones", image: "/placeholder.svg?height=160&width=160" },
      { name: "Bluetooth Speakers", image: "/placeholder.svg?height=160&width=160" },
      { name: "Smart Watches", image: "/placeholder.svg?height=160&width=160" },
      { name: "Power Banks", image: "/placeholder.svg?height=160&width=160" },
      { name: "Phone Cases", image: "/placeholder.svg?height=160&width=160" },
      { name: "Chargers", image: "/placeholder.svg?height=160&width=160" },
      { name: "Action Cams", image: "/placeholder.svg?height=160&width=160" },
      { name: "Microphones", image: "/placeholder.svg?height=160&width=160" },
      { name: "Monitors", image: "/placeholder.svg?height=160&width=160" },
      { name: "Keyboards", image: "/placeholder.svg?height=160&width=160" },
      { name: "Mice", image: "/placeholder.svg?height=160&width=160" },
      { name: "Webcams", image: "/placeholder.svg?height=160&width=160" },
    ],
    subcategories: [
      {
        id: "audio-devices",
        name: "Audio Devices",
        items: [
          { name: "Earbuds", image: "/placeholder.svg?height=160&width=160" },
          { name: "Sound Bars", image: "/placeholder.svg?height=160&width=160" },
          { name: "Amplifiers", image: "/placeholder.svg?height=160&width=160" },
          { name: "Turntables", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
    ],
  },
  {
    id: "home",
    name: "Home & Garden",
    icon: Home,
    items: [
      { name: "Planters", image: "/placeholder.svg?height=160&width=160" },
      { name: "Throw Pillows", image: "/placeholder.svg?height=160&width=160" },
      { name: "Blankets", image: "/placeholder.svg?height=160&width=160" },
      { name: "Kitchen Tools", image: "/placeholder.svg?height=160&width=160" },
      { name: "Storage Bins", image: "/placeholder.svg?height=160&width=160" },
      { name: "Vases", image: "/placeholder.svg?height=160&width=160" },
      { name: "Wall Art", image: "/placeholder.svg?height=160&width=160" },
      { name: "Rugs", image: "/placeholder.svg?height=160&width=160" },
      { name: "Lighting", image: "/placeholder.svg?height=160&width=160" },
      { name: "Curtains", image: "/placeholder.svg?height=160&width=160" },
      { name: "Candles", image: "/placeholder.svg?height=160&width=160" },
      { name: "Garden Tools", image: "/placeholder.svg?height=160&width=160" },
    ],
    subcategories: [
      {
        id: "kitchen-dining",
        name: "Kitchen & Dining",
        items: [
          { name: "Cookware", image: "/placeholder.svg?height=160&width=160" },
          { name: "Dinnerware", image: "/placeholder.svg?height=160&width=160" },
          { name: "Cutlery", image: "/placeholder.svg?height=160&width=160" },
          { name: "Appliances", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
    ],
  },
  {
    id: "sports",
    name: "Sports & Entertainment",
    icon: Dumbbell,
    items: [
      { name: "Yoga Mats", image: "/placeholder.svg?height=160&width=160" },
      { name: "Dumbbells", image: "/placeholder.svg?height=160&width=160" },
      { name: "Jump Ropes", image: "/placeholder.svg?height=160&width=160" },
      { name: "Tennis Balls", image: "/placeholder.svg?height=160&width=160" },
      { name: "Basketballs", image: "/placeholder.svg?height=160&width=160" },
      { name: "Cycling Helmets", image: "/placeholder.svg?height=160&width=160" },
      { name: "Football", image: "/placeholder.svg?height=160&width=160" },
      { name: "Skateboards", image: "/placeholder.svg?height=160&width=160" },
      { name: "Boxing Gloves", image: "/placeholder.svg?height=160&width=160" },
      { name: "Swim Goggles", image: "/placeholder.svg?height=160&width=160" },
      { name: "Camping Tents", image: "/placeholder.svg?height=160&width=160" },
      { name: "Fishing Rods", image: "/placeholder.svg?height=160&width=160" },
    ],
    subcategories: [
      {
        id: "fitness-equipment",
        name: "Fitness Equipment",
        items: [
          { name: "Treadmills", image: "/placeholder.svg?height=160&width=160" },
          { name: "Exercise Bikes", image: "/placeholder.svg?height=160&width=160" },
          { name: "Weight Plates", image: "/placeholder.svg?height=160&width=160" },
          { name: "Resistance Bands", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
    ],
  },
  {
    id: "beauty",
    name: "Beauty",
    icon: Sparkles,
    items: [
      { name: "Lipsticks", image: "/placeholder.svg?height=160&width=160" },
      { name: "Eye Shadow", image: "/placeholder.svg?height=160&width=160" },
      { name: "Brush Sets", image: "/placeholder.svg?height=160&width=160" },
      { name: "Perfume", image: "/placeholder.svg?height=160&width=160" },
      { name: "Nail Polish", image: "/placeholder.svg?height=160&width=160" },
      { name: "Skincare", image: "/placeholder.svg?height=160&width=160" },
      { name: "Hair Dryer", image: "/placeholder.svg?height=160&width=160" },
      { name: "Hair Straightener", image: "/placeholder.svg?height=160&width=160" },
      { name: "Face Masks", image: "/placeholder.svg?height=160&width=160" },
      { name: "Makeup Remover", image: "/placeholder.svg?height=160&width=160" },
      { name: "Moisturizers", image: "/placeholder.svg?height=160&width=160" },
      { name: "Sunscreen", image: "/placeholder.svg?height=160&width=160" },
    ],
    subcategories: [
      {
        id: "skincare-products",
        name: "Skincare Products",
        items: [
          { name: "Cleansers", image: "/placeholder.svg?height=160&width=160" },
          { name: "Serums", image: "/placeholder.svg?height=160&width=160" },
          { name: "Toners", image: "/placeholder.svg?height=160&width=160" },
          { name: "Exfoliators", image: "/placeholder.svg?height=160&width=160" },
        ],
      },
    ],
  },
]

type ViewMode = "menu" | "subcategory"

interface SubcategoryViewProps {
  category: Category
  subcategory: Subcategory
  onBack: () => void
}

function SubcategoryView({ category, subcategory, onBack }: SubcategoryViewProps) {
  return (
    <div className="min-h-screen absolute bg-background">
      <div className="w-full mx-auto px-4 py-6">
        {/* Header with back button */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="text-base font-medium">Back</span>
          </button>
          <h1 className="text-xl font-bold text-foreground">{category.name}</h1>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <aside className="col-span-12 md:col-span-3 lg:col-span-2 border rounded-lg bg-muted/30 p-3">
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">Subcategories</h2>
            <div className="space-y-1 max-h-[70vh] overflow-y-auto pr-1">
              {category.subcategories.map((subcat) => (
                <button
                  key={subcat.id}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                    subcat.id === subcategory.id
                      ? "bg-primary/10 text-primary font-medium border-l-4 border-primary"
                      : "hover:bg-muted text-muted-foreground"
                  )}
                >
                  {subcat.name}
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">{subcategory.name}</h2>
              <span className="text-sm text-muted-foreground">{subcategory.items.length} items</span>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {subcategory.items.map((item, idx) => (
                <Link
                  key={item.name + idx}
                  href="#"
                  className="group flex flex-col items-center gap-2 p-3 rounded-lg border hover:shadow-md hover:border-primary transition-all"
                >
                  <div className="relative w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-sm text-center line-clamp-2 leading-tight">{item.name}</span>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}


export default function AllCategoriesMegaMenu() {
  const [open, setOpen] = React.useState(false)
  const [viewMode, setViewMode] = React.useState<ViewMode>("menu")
  const [selectedCategory, setSelectedCategory] = React.useState<Category | null>(null)
  const [selectedSubcategory, setSelectedSubcategory] = React.useState<Subcategory | null>(null)

  const openTimer = React.useRef<number | null>(null)
  const closeTimer = React.useRef<number | null>(null)
  const [activeCatId, setActiveCatId] = React.useState<string>(CATEGORIES[0].id)

  const activeCategory = React.useMemo(
    () => CATEGORIES.find((c) => c.id === activeCatId) ?? CATEGORIES[0],
    [activeCatId],
  )

  const clearTimers = () => {
    if (openTimer.current) window.clearTimeout(openTimer.current)
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    openTimer.current = null
    closeTimer.current = null
  }

  const requestOpen = () => {
    clearTimers()
    openTimer.current = window.setTimeout(() => setOpen(true), 60)
  }

  const requestClose = () => {
    clearTimers()
    closeTimer.current = window.setTimeout(() => setOpen(false), 120)
  }

  const handleViewAllClick = (category: Category) => {
    if (category.subcategories.length > 0) {
      setSelectedCategory(category)
      setSelectedSubcategory(category.subcategories[0])
      setViewMode("subcategory")
      setOpen(false)
    }
  }

  const handleBackToMenu = () => {
    setViewMode("menu")
    setSelectedCategory(null)
    setSelectedSubcategory(null)
  }

  React.useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        if (viewMode === "subcategory") {
          handleBackToMenu()
        }
      }
    }
    window.addEventListener("keydown", onEsc)
    return () => window.removeEventListener("keydown", onEsc)
  }, [viewMode])

  if (viewMode === "subcategory" && selectedCategory && selectedSubcategory) {
    return <SubcategoryView category={selectedCategory} subcategory={selectedSubcategory} onBack={handleBackToMenu} />
  }

  return (
    <div className="text-black">
      <div className="flex gap-2 px-4">
        <nav className="flex w-full items-center gap-2">
          <div className="relative">
            <Link
              onMouseEnter={requestOpen}
              onMouseLeave={requestClose}
              onFocus={requestOpen}
              onBlur={requestClose}
              href="/all-categories"
              className="flex items-center gap-2 text-white rounded-lg transition-all duration-300 shadow-lg cursor-pointer group min-w-[200px]"
            >
              <Grid3X3 size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-medium text-xs">ALL CATEGORIES</span>
            </Link>

            {/* Enhanced Mega Menu Panel with smooth top-to-bottom animation */}
            <div
              id="all-categories-mega-menu"
              role="menu"
              aria-hidden={!open}
              className={cn(
                "absolute -left-36 top-[calc(100%+2px)] z-[9999] w-[100vw] rounded-lg border bg-background shadow-xl overflow-hidden",
                "transition-all duration-300 ease-out origin-top",
                open
                  ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto h-screen"
                  : "opacity-0 scale-y-0 -translate-y-2 pointer-events-none",
              )}
              style={{
                maxHeight: open ? "90vh" : "0",
                transformOrigin: "top center",
              }}
              onMouseEnter={requestOpen}
              onMouseLeave={requestClose}
            >
              <div className="grid grid-cols-12 gap-0 h-full">
                {/* Left: Category list */}
                <aside className="col-span-12 md:col-span-4 lg:col-span-3 border-r">
                  <div className="h-full overflow-y-auto p-2 md:p-8" style={{ maxHeight: "50vh" }}>
                    <h3 className="sr-only">Browse categories</h3>
                    <ul className="space-y-1">
                      {CATEGORIES.map((cat) => {
                        const Icon = cat.icon
                        const active = activeCatId === cat.id
                        return (
                          <li key={cat.id}>
                            <button
                              className={cn(
                                "w-full flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm",
                                "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 cursor-pointer focus-visible:ring-ring transition-colors",
                                active ? "bg-muted font-medium border-l-4 border-black" : "",
                              )}
                              onMouseEnter={() => setActiveCatId(cat.id)}
                              onFocus={() => setActiveCatId(cat.id)}
                              aria-current={active ? "true" : undefined}
                            >
                              <Icon className="h-5 w-5 text-muted-foreground" />
                              <span className="truncate">{cat.name}</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </aside>

                {/* Right: Items grid */}
                <section className="col-span-12 md:col-span-8 lg:col-span-9">
                  <div className="h-full overflow-y-auto p-4 md:p-6" style={{ maxHeight: "80vh" }}>
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Categories for you</h3>
                      <button
                        // onClick={() => handleViewAllClick(activeCategory)}
                        className="text-sm text-primary hover:underline transition-colors"
                      >
                        View all
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                      {activeCategory.items.map((item, idx) => (
                        <Link
                          key={item.name + idx}
                          href="#"
                          className="group grid justify-items-center gap-2 rounded-md p-2  transition-colors"
                        >
                          <div className="relative h-28 w-28">
                            <div className="absolute inset-0 rounded-full bg-muted" />
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              width={160}
                              height={160}
                              className="relative z-10 h-28 w-28 rounded-full object-cover ring-1 ring-muted-foreground/10 group-hover:ring-primary/30 transition-all group-hover:scale-105"
                              decoding="async"
                            />
                          </div>
                          <span className="line-clamp-2 text-center text-sm">{item.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}
