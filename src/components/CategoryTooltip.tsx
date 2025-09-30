"use client"

interface CategoryTooltipProps {
  title: string
  children: string[]
  isVisible: boolean
  position: { x: number; y: number }
}

export default function CategoryTooltip({ title, children, isVisible, position }: CategoryTooltipProps) {
  if (!isVisible) return null

  return (
    <div
      className="fixed z-50 w-64 bg-white border border-gray-200 rounded-lg shadow-xl p-4"
      style={{
        left: position.x,
        top: position.y,
        transform: "translateY(-50%)",
      }}
    >
      <h4 className="font-semibold text-gray-800 mb-2 text-sm border-b pb-1">{title}</h4>
      <div className="space-y-1 max-h-48 overflow-y-auto">
        {children.map((child, index) => (
          <a
            key={index}
            href="#"
            className="block text-xs text-gray-600 hover:text-blue-600 transition-colors py-1 hover:bg-gray-50 px-2 rounded"
          >
            {child}
          </a>
        ))}
      </div>
    </div>
  )
}
