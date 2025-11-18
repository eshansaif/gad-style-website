"use client";

import { useEffect, useState } from "react";
import { getNewArrivalsFromServer } from "@/lib/api";
import FilterProductCard from "@/components/FilterProductCard";
import { Grid3X3, List } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationLink,
} from "@/components/ui/pagination";

export default function NewArrivals() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [showCount, setShowCount] = useState("10");
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      const res = await getNewArrivalsFromServer({
        page,
        per_page: Number(showCount),
        sort_by: sortBy,
      });

      const list = res?.data?.data || [];
      setProducts(list);

      // Calculate pagination based on API response
      const totalProducts = res?.data?.total || list.length;
      const pages = Math.ceil(totalProducts / Number(showCount));
      setTotalPages(pages);

      setLoading(false);
    }

    fetchData();
  }, [page, showCount, sortBy]);

  if (loading) return <div className="text-center py-10">Loading New Arrivals...</div>;

  return (
    <div className="bg-white md:w-10/12 w-full max-w-screen-xl mx-auto px-2 sm:px-5 pt-6 pb-10">
     <div className="flex justify-center items-center gap-2 mb-8">
       <h1 className="text-3xl font-bold text-center ">New Arrivals</h1>

       <span className="text-gray-600 text-sm">({products.length})</span>
     </div>

    

      {/* Product Grid */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 border border-gray-200 rounded-md p-2"
            : "grid grid-cols-1 gap-y-2"
        }
      >
        {products.map((p: any) => (
          <FilterProductCard
            key={p.id}
            product={{
              id: p.id,
              title: p.name,
              price: p.retails_price,
              image: p.image_path || p.image_paths?.[0] || "/no-image.jpg",
              brand: p.brand_name,
              category: p.category?.name,
              rating: 4,
            }}
            isWishlisted={false}
            onWishlistToggle={() => {}}
            viewMode={viewMode}
          />
        ))}
      </div>

      {/* Pagination */}
      <Pagination className="mt-10">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className={page <= 1 ? "opacity-50 pointer-events-none" : ""}
            />
          </PaginationItem>

          {Array.from({ length: totalPages }, (_, i) => (
            <PaginationItem key={i}>
              <PaginationLink
                isActive={page === i + 1}
                onClick={() => setPage(i + 1)}
                className="cursor-pointer"
              >
                {i + 1}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              className={page >= totalPages ? "opacity-50 pointer-events-none" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
