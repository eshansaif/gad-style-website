// import * as React from "react"
// import { Slot } from "@radix-ui/react-slot"
// import { ChevronRight, MoreHorizontal } from "lucide-react"

// import { cn } from "@/lib/utils"

// function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
//   return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
// }

// function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
//   return (
//     <ol
//       data-slot="breadcrumb-list"
//       className={cn(
//         "text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5",
//         className
//       )}
//       {...props}
//     />
//   )
// }

// function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
//   return (
//     <li
//       data-slot="breadcrumb-item"
//       className={cn("inline-flex items-center gap-1.5", className)}
//       {...props}
//     />
//   )
// }

// function BreadcrumbLink({
//   asChild,
//   className,
//   ...props
// }: React.ComponentProps<"a"> & {
//   asChild?: boolean
// }) {
//   const Comp = asChild ? Slot : "a"

//   return (
//     <Comp
//       data-slot="breadcrumb-link"
//       className={cn("hover:text-foreground transition-colors", className)}
//       {...props}
//     />
//   )
// }

// function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
//   return (
//     <span
//       data-slot="breadcrumb-page"
//       role="link"
//       aria-disabled="true"
//       aria-current="page"
//       className={cn("text-foreground font-normal", className)}
//       {...props}
//     />
//   )
// }

// function BreadcrumbSeparator({
//   children,
//   className,
//   ...props
// }: React.ComponentProps<"li">) {
//   return (
//     <li
//       data-slot="breadcrumb-separator"
//       role="presentation"
//       aria-hidden="true"
//       className={cn("[&>svg]:size-3.5", className)}
//       {...props}
//     >
//       {children ?? <ChevronRight />}
//     </li>
//   )
// }

// function BreadcrumbEllipsis({
//   className,
//   ...props
// }: React.ComponentProps<"span">) {
//   return (
//     <span
//       data-slot="breadcrumb-ellipsis"
//       role="presentation"
//       aria-hidden="true"
//       className={cn("flex size-9 items-center justify-center", className)}
//       {...props}
//     >
//       <MoreHorizontal className="size-4" />
//       <span className="sr-only">More</span>
//     </span>
//   )
// }

// export {
//   Breadcrumb,
//   BreadcrumbList,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
//   BreadcrumbEllipsis,
// }



import React from "react"
import Link from "next/link"
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-1 text-sm text-gray-600 mb-6">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <ChevronRight className="h-4 w-4 text-gray-400" />}
          {item.href ? (
            <Link 
              href={item.href} 
              className="hover:text-blue-600 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900 font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}