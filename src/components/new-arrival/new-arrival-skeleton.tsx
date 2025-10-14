import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function NewArrivalSkeleton() {
  return (
    <section className="w-full py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-6 w-24" />
        </div>

        {/* Product Grid with Navigation */}
        <div className="relative">
          {/* Left Navigation Arrow */}
          <button
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 -translate-x-4 rounded-full bg-background p-2 shadow-md"
            disabled
          >
            <ChevronLeft className="h-6 w-6 text-muted-foreground" />
          </button>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg border bg-card"
              >
                {/* Discount Badge Skeleton */}
                <div className="absolute left-2 top-2 z-10">
                  <Skeleton className="h-6 w-16 rounded" />
                </div>

                {/* Product Image Skeleton */}
                <div className="aspect-square w-full overflow-hidden bg-muted">
                  <Skeleton className="h-full w-full" />
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-2">
                  {/* Product Title */}
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />

                  {/* Product Price */}
                  <Skeleton className="h-6 w-20 mt-2" />
                </div>
              </div>
            ))}
          </div>

          {/* Right Navigation Arrow */}
          <button
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-4 rounded-full bg-background p-2 shadow-md"
            disabled
          >
            <ChevronRight className="h-6 w-6 text-muted-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
}
