"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Grid3X3, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type ChildCategory = {
  id: number;
  sub_category_id: number;
  name: string;
  description?: string | null;
  image_url?: string | null;
};

type SubCategory = {
  id: number;
  category_id: number;
  name: string;
  description?: string | null;
  images?: string[];
  banners?: string[];
  user_id: number;
  child_categories: ChildCategory[];
};

type CategoryFromApi = {
  id: number;
  name: string;
  description?: string | null;
  image_url?: string | null;
  banner?: string | null;
  sub_category: SubCategory[];
};

type ViewMode = "menu" | "subcategory";

interface SubcategoryViewProps {
  category: CategoryFromApi;
  subcategory: SubCategory;
  onBack: () => void;
}

function SubcategoryView({
  category,
  subcategory,
  onBack,
}: SubcategoryViewProps) {
  // unchanged
  return (
    <div className="min-h-screen absolute bg-background w-full">
      <div className="w-full mx-auto px-4 py-6">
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
          {/* Sidebar */}
          <aside className="col-span-12 md:col-span-3 lg:col-span-2 border rounded-lg bg-muted/30 p-3">
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">
              Subcategories
            </h2>
            <div className="space-y-1 max-h-[70vh] overflow-y-auto pr-1">
              {category.sub_category.map((subcat) => (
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

          {/* Main */}
          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">{subcategory.name}</h2>
              <span className="text-sm text-muted-foreground">
                {subcategory.child_categories.length} items
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {subcategory.child_categories.map((item) => (
                <Link
                  key={item.id}
                  href="#"
                  className="group flex flex-col items-center gap-2 p-3 rounded-lg border hover:shadow-md hover:border-primary transition-all"
                >
                  <div className="relative w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                    <Image
                      src={category.image_url || "/placeholder.svg"}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-sm text-center line-clamp-2 leading-tight">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function AllCategoriesMegaMenu({
  categories,
}: {
  categories: CategoryFromApi[];
}) {
  const CATEGORIES = categories?.data;
  const [open, setOpen] = React.useState(false);
  const [viewMode, setViewMode] = React.useState<ViewMode>("menu");
  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryFromApi | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] =
    React.useState<SubCategory | null>(null);
  const [hoveredSub, setHoveredSub] = React.useState<number | null>(null);

  const openTimer = React.useRef<number | null>(null);
  const closeTimer = React.useRef<number | null>(null);
  const [activeCatId, setActiveCatId] = React.useState<number>(
    CATEGORIES[0]?.id ?? 0
  );

  const activeCategory = React.useMemo(
    () => CATEGORIES.find((c: any) => c.id === activeCatId) ?? CATEGORIES[0],
    [activeCatId, CATEGORIES]
  );

  const clearTimers = () => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  };

  const requestOpen = () => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setOpen(true), 60);
  };

  const requestClose = () => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const handleViewAllClick = (category: CategoryFromApi) => {
    if (category.sub_category.length > 0) {
      setSelectedCategory(category);
      setSelectedSubcategory(category.sub_category[0]);
      setViewMode("subcategory");
      setOpen(false);
    }
  };

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");

  const handleBackToMenu = () => {
    setViewMode("menu");
    setSelectedCategory(null);
    setSelectedSubcategory(null);
  };

  React.useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        if (viewMode === "subcategory") handleBackToMenu();
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [viewMode]);

  if (viewMode === "subcategory" && selectedCategory && selectedSubcategory) {
    return (
      <SubcategoryView
        category={selectedCategory}
        subcategory={selectedSubcategory}
        onBack={handleBackToMenu}
      />
    );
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
              <Grid3X3
                size={20}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
              <span className="font-medium text-xs">ALL CATEGORIES</span>
            </Link>

            <div
              id="all-categories-mega-menu"
              role="menu"
              aria-hidden={!open}
              className={cn(
                "absolute -left-36 top-[calc(100%+2px)] z-[9999] w-[100vw] rounded-lg border bg-background shadow-xl overflow-hidden transition-all duration-300 ease-out origin-top",
                open
                  ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto h-screen"
                  : "opacity-0 scale-y-0 -translate-y-2 pointer-events-none"
              )}
              style={{
                maxHeight: open ? "90vh" : "0",
                transformOrigin: "top center",
              }}
              onMouseEnter={requestOpen}
              onMouseLeave={requestClose}
            >
              <div className="grid grid-cols-12 gap-0 h-full">
                {/* Category List */}
                <aside className="col-span-12 md:col-span-4 lg:col-span-3 border-r">
                  <div
                    className="h-full overflow-y-auto p-2 md:p-8"
                    style={{ maxHeight: "70vh" }}
                  >
                    <ul className="space-y-1">
                      {CATEGORIES.map((cat: CategoryFromApi) => {
                        const active = activeCatId === cat.id;
                        return (
                          <Link
                            href={`/products/category/${cat?.id}/${slugify(
                              cat?.name
                            )}`}
                            key={cat.id}
                          >
                            <li>
                              <button
                                className={cn(
                                  "w-full flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors cursor-pointer",
                                  active
                                    ? "bg-muted font-medium border-l-4 border-black"
                                    : "hover:bg-muted text-muted-foreground"
                                )}
                                onMouseEnter={() => setActiveCatId(cat.id)}
                                onFocus={() => setActiveCatId(cat.id)}
                                aria-current={active ? "true" : undefined}
                              >
                                <span className="truncate">{cat.name}</span>
                              </button>
                            </li>
                          </Link>
                        );
                      })}
                    </ul>
                  </div>
                </aside>

                {/* Items Grid */}
                <section className="col-span-12 md:col-span-8 lg:col-span-9">
                  <div
                    className="h-full overflow-y-auto p-4 md:p-6"
                    style={{ maxHeight: "80vh" }}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-xl font-semibold">
                        {activeCategory.name}
                      </h3>
                      {activeCategory.sub_category?.length > 0 && (
                        <button
                          onClick={() => handleViewAllClick(activeCategory)}
                          className="text-sm text-primary hover:underline transition-colors"
                        >
                          View all
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                      {activeCategory.sub_category?.length > 0 ? (
                        activeCategory.sub_category.map((subcat) => (
                          <div
                            key={subcat.id}
                            className="relative group grid justify-items-center gap-2 rounded-md p-2 transition border hover:shadow-sm"
                            onMouseEnter={() => setHoveredSub(subcat.id)}
                            onMouseLeave={() => setHoveredSub(null)}
                          >
                            <Link
                              href={`/products/subcategory/${
                                subcat.id
                              }/${slugify(subcat.name)}`}
                              className="flex flex-col items-center gap-2"
                            >
                              <div className="relative h-28 w-28">
                                <div className="absolute inset-0 rounded-full bg-muted" />
                                <Image
                                  src={
                                    activeCategory.image_url ||
                                    "/placeholder.svg"
                                  }
                                  alt={subcat.name}
                                  width={160}
                                  height={160}
                                  className="relative z-10 h-28 w-28 rounded-full object-cover ring-1 ring-muted-foreground/10 group-hover:ring-primary/30 transition-all group-hover:scale-105"
                                  decoding="async"
                                />
                              </div>
                              <span className="line-clamp-2 text-center text-sm">
                                {subcat.name}
                              </span>
                            </Link>

                            {/* Hover popup for child categories */}
                            {hoveredSub === subcat.id &&
                              subcat.child_categories?.length > 0 && (
                                <div className="absolute z-50 top-full  left-5 mt-0 w-60 bg-background border rounded-lg shadow-xl p-3 animate-in fade-in slide-in-from-top-2">
                                  <h4 className="text-sm font-medium mb-2 text-primary text-center">
                                    {subcat.child_categories.length > 1
                                      ? "Child Categories"
                                      : "Child Category"}
                                  </h4>
                                  <div className="grid grid-cols-2 gap-2">
                                    {subcat.child_categories.map((child) => (
                                      <Link
                                        key={child.id}
                                        href={`/products/child-category/${
                                          child.id
                                        }/${slugify(child.name)}`}
                                        className="flex flex-col items-center gap-1 rounded-md p-2 hover:bg-muted transition-colors"
                                      >
                                        <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted">
                                          <Image
                                            src={
                                              child.image_url ||
                                              "/placeholder.svg"
                                            }
                                            alt={child.name}
                                            fill
                                            className="object-cover"
                                          />
                                        </div>
                                        <span className="text-xs text-center line-clamp-2">
                                          {child.name}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )}
                            {/* End hover popup */}
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-muted-foreground col-span-full text-center">
                          No subcategories found.
                        </div>
                      )}
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
