"use client";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton"; // ShadCn skeleton component

export default function SearchPageSkeleton() {
  return (
    <div className="bg-white md:w-10/12 w-full mx-auto px-5 pt-6 pb-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6 flex items-center gap-2">
        <Skeleton className="h-4 w-12" />
        <span>›</span>
        <Skeleton className="h-4 w-20" />
      </nav>

      {/* Title */}
      <Skeleton className="h-8 w-64 mx-auto mb-8" />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar skeleton */}
        <div className="hidden lg:block w-64 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-5 w-32 mb-2" />
              {Array.from({ length: 5 }).map((__, j) => (
                <Skeleton key={j} className="h-4 w-40" />
              ))}
            </div>
          ))}
        </div>

        {/* Main skeleton grid */}
        <div className="flex-1">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
            <Skeleton className="h-5 w-40" />
            <div className="flex gap-3">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-8 w-24" />
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 border p-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="p-4 border rounded-lg space-y-3 bg-white shadow-sm"
              >
                <Skeleton className="h-40 w-full rounded-md" />
                <Skeleton className="h-4 w-5/6 mx-auto" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
                <Skeleton className="h-5 w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
