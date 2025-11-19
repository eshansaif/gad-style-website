"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import FlashDealsCard from "@/components/FlashDealsCard";
import CategoryTabs from "@/components/CategoryTabs";
import { getCampaigns } from "@/lib/api";
import Timer from "@/components/Timer";

type FlashDealProduct = {
  id: number;
  [key: string]: any;
};

export default function FlashDealsPage() {
  const [flashProducts, setFlashProducts] = useState<FlashDealProduct[]>([]);
  const [flashDealData, setFlashDealData] = useState<FlashDealProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategoryId, setActiveCategoryId] = useState<number>(0);
  const tabsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchFlashDeals = async () => {
      setLoading(true);
      try {
        const res = await getCampaigns();
        const campaigns = res?.campaigns?.data ?? [];
        const flashDeal = campaigns.find((c: any) =>
          c?.name?.toLowerCase().includes("flash")
        );

        if (flashDeal?.products) {
          if (activeCategoryId === 0) {
            setFlashDealData(flashDeal);
            setFlashProducts(flashDeal.products);
          } else {
            // Filter products by selected category if category exists
            const filtered = flashDeal.products.filter(
              (p: any) => p.category_id === activeCategoryId
            );
            setFlashProducts(filtered);
          }
        } else {
          setFlashProducts([]);
        }
      } catch (err) {
        console.error(err);
        setFlashProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFlashDeals();
  }, [activeCategoryId]);

  return (
    <div className="">

        <Timer data={flashDealData}></Timer>
        {/* Category Tabs */}
        <div>
  <CategoryTabs
    activeCategoryId={activeCategoryId}
    setActiveCategoryId={setActiveCategoryId}
    tabsRef={tabsRef}
  />
</div>

      <div className="container">

        {/* Flash Deals Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 mb-5 lg:grid-cols-5 2xl:grid-cols-6 gap-3 mt-4">
          {loading ? (
            <LoaderCircle className="mx-auto animate-spin text-red-500 col-span-full" size={40} />
          ) : flashProducts.length ? (
            flashProducts.map((product: FlashDealProduct, index: number) => (
              <div
                key={`${product.id}-${index}`}
                className="animate-fadeInUp opacity-0"
                style={{
                  animationDelay: `${index * 0.05}s`,
                  animationFillMode: "forwards",
                }}
              >
                <FlashDealsCard product={product} />
              </div>
            ))
          ) : (
            <p className="col-span-full text-center">No Flash deals data found!</p>
          )}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
