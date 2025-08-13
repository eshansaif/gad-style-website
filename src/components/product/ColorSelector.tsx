import { useState } from "react";
import Image from "next/image";

export default function ColorSelector({ colors }) {
  const [selectedColor, setSelectedColor] = useState(null);

  return (
    <div>
      {/* Selected color label */}
      <p className="text-sm font-medium mb-2">
        Color: {selectedColor ? selectedColor.label.toUpperCase() : "No color"}
      </p>

      {/* Color options */}
      <div className="flex gap-3 mb-2">
        {colors.map((color) => (
          <button
            key={color.label}
            onClick={() => setSelectedColor(color)}
            className={`p-1 rounded-md border-2 transition ${
              selectedColor?.label === color.label
                ? "border-black"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <Image
            unoptimized
              src={color.image}
              alt={color.label}
              width={40}
              height={40}
              className="rounded"
            />
          </button>
        ))}
      </div>

      {/* Clear selection */}
      <button
        onClick={() => setSelectedColor(null)}
        className="text-xs text-gray-500 hover:underline"
      >
        CLEAR
      </button>
    </div>
  );
}
