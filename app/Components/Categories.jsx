import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Categories() {
  const categories = [
    {
      name: "Charger",
      image: "/adapter (1).png",
      alt: "Charger",
    },
    {
      name: "Security Camara",
      image: "/cctv.png",
      alt: "Camara",
    },
    {
      name: "Eearbuds",
      image: "/earphone.png",
      alt: "Eearbuds",
    },
    {
      name: "Fan",
      image: "/fan.png",
      alt: "Fan",
    },
    {
      name: "gift",
      image: "/gift.png",
      alt: "gift",
    },
    {
      name: "Gadgets",
      image: "/gadgets.png",
      alt: "Gadgets",
    },
    {
      name: "Power bank",
      image: "/power-bank.png",
      alt: "Power bank",
    },
    {
      name: "KIDS",
      image: "/donate.png",
      alt: "Kids",
    },
    {
      name: "Phone Cover",
      image: "/tempered-glass.png",
      alt: "Kids",
    },
    
    {
      name: "Watch",
      image: "/wrist-watch.png",
      alt: "Watch",
    },
  ]

  return (
    <div className="w-11/12 mx-auto mt-6 pb-4 py-6">
      <div className="flex justify-center items-center gap-7 overflow-hidden">
        {categories.map((category, index) => (
          <div key={index} className="flex flex-col items-center justify-center cursor-pointer group">
            <div className="w-24 h-24 rounded-full border shadow-sm border-gray-300 flex items-center justify-center mb-2 group-hover:bg-gray-100 transition-colors p-7">
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.alt}
                width={50}
                height={50}
                className="object-contain"
              />
            </div>
            <span className="text-xs font-medium text-gray-700 text-center uppercase leading-tight">{category.name}</span>
          </div>
        ))}

        {/* Categories Menu Button */}
        <div className="flex flex-col items-center cursor-pointer group">
          <div size="icon" className="w-24 h-24 rounded-full bg-[#8B4B6B] flex justify-center items-center hover:bg-[#7A4159] mb-2">
            <Menu size={30} className=" text-white text-6xl" />
          </div>
          <span className="text-xs font-medium text-gray-700 text-center leading-tight">CATEGORIES</span>
        </div>
      </div>
    </div>
  )
}
