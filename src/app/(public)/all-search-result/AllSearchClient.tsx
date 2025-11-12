"use client";
import { useState, useMemo } from "react";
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
import { Input } from "@/components/ui/input";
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
import { useGetSearchProductsQuery } from "@/store/services/searchApi";
import SearchPageSkeleton from "./SearchPageSkeleton";

interface FilterOptions {
  attributes?: Record<string, Record<string, string>>;
  price_range?: { min: number; max: number };
  brands?: Record<string, string>;
}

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
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedAttrs, setSelectedAttrs] = useState<Record<string, string[]>>(
    {}
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // --- RTK QUERY Hook ---
  const { data, isFetching, isLoading } = useGetSearchProductsQuery({
    keyword,
    page,
    limit: Number(showCount),
  });

  const products = data?.data?.data?.data || data?.data?.data || [];
  const filterOptions: FilterOptions = data?.filter_options || {};
  const totalPages = data?.data?.last_page || 1;

  // --- Filtering & Sorting ---
  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedBrands.length)
      list = list.filter(
        (p) => p.brands && selectedBrands.includes(p.brands.name)
      );
    Object.entries(selectedAttrs).forEach(([attr, vals]) => {
      if (vals.length)
        list = list.filter((p: any) =>
          p.items?.some((it: any) =>
            it.attributes?.some(
              (a: any) =>
                a.attribute.name === attr &&
                vals.includes(a.attribute_value.value)
            )
          )
        );
    });
    if (minPrice || maxPrice) {
      const min = minPrice ? parseFloat(minPrice) : 0;
      const max = maxPrice ? parseFloat(maxPrice) : Number.POSITIVE_INFINITY;
      list = list.filter(
        (p) => p.retails_price >= min && p.retails_price <= max
      );
    }
    switch (sortBy) {
      case "price-low":
        list.sort((a, b) => a.retails_price - b.retails_price);
        break;
      case "price-high":
        list.sort((a, b) => b.retails_price - a.retails_price);
        break;
      default:
        break;
    }
    return list;
  }, [products, selectedBrands, selectedAttrs, minPrice, maxPrice, sortBy]);

  const handleAttrToggle = (attr: string, val: string) => {
    setSelectedAttrs((prev) => {
      const copy = { ...prev };
      const vals = copy[attr] || [];
      copy[attr] = vals.includes(val)
        ? vals.filter((v) => v !== val)
        : [...vals, val];
      return copy;
    });
  };

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {filterOptions?.brands && (
        <div>
          <h3 className="font-semibold mb-4">Brands</h3>
          <div className="space-y-2">
            {Object.values(filterOptions.brands).map((brand) => (
              <Label
                key={brand}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={() => handleBrandToggle(brand)}
                />
                <span className="text-sm">{brand}</span>
              </Label>
            ))}
          </div>
        </div>
      )}
      {filterOptions?.attributes &&
        Object.entries(filterOptions.attributes).map(([attr, values]) => (
          <div key={attr}>
            <h3 className="font-semibold mb-4">{attr}</h3>
            <div className="space-y-2">
              {Object.values(values).map((val) => (
                <Label
                  key={val}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Checkbox
                    checked={selectedAttrs[attr]?.includes(val) || false}
                    onCheckedChange={() => handleAttrToggle(attr, val)}
                  />
                  <span className="text-sm">{val}</span>
                </Label>
              ))}
            </div>
          </div>
        ))}
      {filterOptions?.price_range && (
        <div>
          <h3 className="font-semibold mb-4">Price</h3>
          <div className="flex gap-2 mb-3">
            <Input
              placeholder={`Min (${filterOptions.price_range.min})`}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              type="number"
            />
            <Input
              placeholder={`Max (${filterOptions.price_range.max})`}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              type="number"
            />
          </div>
          <Button size="sm" variant="outline">
            Apply
          </Button>
        </div>
      )}
    </div>
  );

  // --- UI ---
  return (
    <div className="bg-white md:w-10/12 w-full mx-auto px-5 pt-6 pb-10">
      <nav className="text-sm text-gray-600 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-900">
          Home
        </Link>
        <span>›</span>
        <span className="text-gray-900 font-semibold">Search Results</span>
      </nav>

      <h1 className="text-3xl font-bold text-center mb-8">
        Showing Results for “{keyword}”
      </h1>

      {isLoading || isFetching ? (
        <SearchPageSkeleton />
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="hidden lg:block w-64">
            <FilterContent />
          </div>
          <div className="flex-1">
            {/* Filter bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 text-gray-600 text-sm">
                {filteredProducts.length} Products Found
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 items-center justify-end justify-items-end">
                <div className="md:hidden block">
                  <Sheet
                    open={mobileFiltersOpen}
                    onOpenChange={setMobileFiltersOpen}
                  >
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80 overflow-y-auto">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>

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
                      <SelectItem value="price-low">Price Low→High</SelectItem>
                      <SelectItem value="price-high">Price High→Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-fit flex overflow-hidden rounded border">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    className="rounded-none cursor-pointer"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    className="rounded-none cursor-pointer border-l"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 border p-2"
                  : "grid grid-cols-1 gap-y-4"
              }
            >
              {filteredProducts.map((p) => (
                <FilterProductCard
                  key={p.id}
                  product={{
                    id: p.id,
                    title: p.name,
                    price: p.retails_price,
                    image:
                      p.image_path || p.image_paths?.[0] || "/placeholder.svg",
                    brand: p.brands?.name,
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
                    className={
                      page <= 1 ? "pointer-events-none opacity-50" : ""
                    }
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
          </div>
        </div>
      )}
    </div>
  );
}
