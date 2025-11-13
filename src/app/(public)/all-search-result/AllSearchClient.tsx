"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Grid3X3, List, Filter } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationLink,
} from "@/components/ui/pagination";
import FilterProductCard from "@/components/FilterProductCard";
import {
  useGetSearchProductsQuery,
  useGetFilteredProductsQuery,
} from "@/store/services/searchApi";
import SearchPageSkeleton from "./SearchPageSkeleton";
import { Slider } from "@/components/ui/slider";

export default function AllSearchClient({
  keyword,
  initialPage,
  initialLimit,
}: {
  keyword: string;
  initialPage: number;
  initialLimit: number;
}) {
  const [page, setPage] = useState(initialPage);
  const [showCount, setShowCount] = useState(String(initialLimit));
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [selectedBrandId, setSelectedBrandId] = useState<string | undefined>();
  const [selectedAttrValueIds, setSelectedAttrValueIds] = useState<string[]>(
    []
  );

  // — fetch initial filters
  const { data: searchData, isLoading: filtersLoading } =
    useGetSearchProductsQuery({ keyword, limit: Number(showCount), page: 1 });

  const filterOptions = searchData?.filter_options || {
    attributes: {},
    brands: {},
    price_range: { min: 0, max: 100000 },
  };

  // — slider state + debounce
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filterOptions.price_range.min,
    filterOptions.price_range.max,
  ]);
  const [debouncedPriceRange, setDebouncedPriceRange] = useState(priceRange);

  // Reset slider on new keyword
  useEffect(() => {
    const { min, max } = filterOptions.price_range;
    setPriceRange([min, max]);
    setDebouncedPriceRange([min, max]);
  }, [filterOptions.price_range.min, filterOptions.price_range.max]);

  // Debounce 400 ms after slider stop
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedPriceRange(priceRange), 400);
    return () => clearTimeout(timer);
  }, [priceRange]);

  // — filtered products
  const {
    data: filteredData,
    isFetching,
    isLoading,
  } = useGetFilteredProductsQuery({
    keyword,
    page,
    per_page: Number(showCount),
    sort_by: sortBy,
    min_price: debouncedPriceRange[0],
    max_price: debouncedPriceRange[1],
    brand_id: selectedBrandId,
    attribute_value_ids: selectedAttrValueIds,
  });

  const products = filteredData?.data?.data || [];
  const totalPages = filteredData?.data?.last_page || 1;

  // — filter toggles
  const handleBrandToggle = (brandId: string) => {
    setSelectedBrandId((prev) => (prev === brandId ? undefined : brandId));
    setPage(1);
  };
  const handleAttrToggle = (valId: string) => {
    setSelectedAttrValueIds((prev) =>
      prev.includes(valId) ? prev.filter((v) => v !== valId) : [...prev, valId]
    );
    setPage(1);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Brand */}
      {filterOptions?.brands && (
        <div>
          <h3 className="font-semibold mb-4">Brand</h3>
          <div className="space-y-2">
            {Object.entries(filterOptions.brands).map(([id, name]) => (
              <Label
                key={id}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  checked={selectedBrandId === id}
                  onCheckedChange={() => handleBrandToggle(id)}
                />
                <span className="text-sm">{name}</span>
              </Label>
            ))}
          </div>
        </div>
      )}

      {/* Attributes */}
      {filterOptions?.attributes &&
        Object.entries(filterOptions.attributes).map(([attr, values]) => (
          <div key={attr}>
            <h3 className="font-semibold mb-4">{attr}</h3>
            <div className="space-y-2">
              {Object.entries(values).map(([valId, valName]) => (
                <Label
                  key={valId}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Checkbox
                    checked={selectedAttrValueIds.includes(valId)}
                    onCheckedChange={() => handleAttrToggle(valId)}
                  />
                  <span className="text-sm">{valName}</span>
                </Label>
              ))}
            </div>
          </div>
        ))}

      {/* Price Range slider */}
      {filterOptions?.price_range && (
        <div>
          <h3 className="font-semibold mb-4">Price Range</h3>
          <div className="px-1 pb-2">
            <Slider
              value={priceRange}
              min={filterOptions.price_range.min}
              max={filterOptions.price_range.max}
              step={50}
              onValueChange={(v: number[]) => setPriceRange([v[0], v[1]])}
              className="w-full"
            />
            <div className="flex justify-between mt-2 text-xs sm:text-sm font-medium text-gray-700">
              <span>৳{priceRange[0].toLocaleString()}</span>
              <span>৳{priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (isLoading || filtersLoading || isFetching) return <SearchPageSkeleton />;

  return (
    <div className="bg-white md:w-10/12 w-full max-w-screen-xl mx-auto px-2 sm:px-5 pt-6 pb-10">
      <nav className="text-sm text-gray-600 mb-6 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-gray-900">
          Home
        </Link>
        <span>›</span>
        <span className="text-gray-900 font-semibold">Search Results</span>
      </nav>

      <h1 className="text-3xl font-bold text-center mb-8 break-words">
        Showing results for “{keyword}”
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-full lg:w-64 flex-shrink-0">
          <FilterContent />
        </aside>

        {/* Main */}
        <section className="flex-1 w-full">
          {/* top bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <span className="text-gray-600 text-sm">
              {products.length} Products Found
            </span>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 justify-end w-full sm:w-auto">
              {/* Sort + Show (unchanged) */}
              <div className="flex items-center gap-2">
                <span className="hidden md:block text-sm">Show:</span>
                <Select value={showCount} onValueChange={setShowCount}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden md:block text-sm">Sort:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="price_low_to_high">
                      Price Low→High
                    </SelectItem>
                    <SelectItem value="price_high_to_low">
                      Price High→Low
                    </SelectItem>
                    <SelectItem value="by_rating">By Rating</SelectItem>
                    <SelectItem value="a_to_z">A → Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-fit flex overflow-hidden rounded border">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <div className="lg:hidden">
                {/* Mobile filter toggle */}
                <Sheet
                  open={mobileFiltersOpen}
                  onOpenChange={setMobileFiltersOpen}
                >
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" /> Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="left"
                    className="w-80 max-w-[90%] overflow-y-auto"
                  >
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>

          {/* product grid */}
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-0 sm:gap-0 border border-gray-200 rounded-md p-2 sm:p-3"
                : "grid grid-cols-1 gap-y-0"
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

          {/* pagination */}
          <Pagination className="mt-10">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  className={page <= 1 ? "pointer-events-none opacity-50" : ""}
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
                  onClick={() => setPage((p) => (p < totalPages ? p + 1 : p))}
                  className={
                    page >= totalPages ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </section>
      </div>
    </div>
  );
}
