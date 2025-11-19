"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import FlashDealsCard from "@/components/FlashDealsCard";
import CategoryTabs from "@/components/CategoryTabs";
import { getCampaigns } from "@/lib/api";
import Timer from "@/components/Timer";

type BigsaveProduct = {
  id: number;
  [key: string]: any;
};

export default function BigsavesPage() {
  const [bigSave, setBigsave] = useState<BigsaveProduct[]>([]);
  const [bigsaveData, setBigsaveData] = useState<BigsaveProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategoryId, setActiveCategoryId] = useState<number>(0);
  const tabsRef = useRef<HTMLDivElement | null>(null);
console.log(bigsaveData);
  useEffect(() => {
    const fetchBigsave = async () => {
      setLoading(true);
      try {
        const res = await getCampaigns();
        const campaigns = res?.campaigns?.data ?? [];
        console.log(campaigns);
        const bigSave = campaigns.find((c: any) =>
          c?.name?.toLowerCase().includes("big")
        );

        if (bigSave?.products) {
          if (activeCategoryId === 0) {
            setBigsaveData(bigSave);
            setBigsave(bigSave.products);
          } else {
            // Filter products by selected category if category exists
            const filtered = bigSave.products.filter(
              (p: any) => p.category_id === activeCategoryId
            );
            setBigsave(filtered);
          }
        } else {
          setBigsave([]);
        }
      } catch (err) {
        console.error(err);
        setBigsave([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBigsave();
  }, [activeCategoryId]);

  return (
    <div className="">

        <Timer data={bigsaveData}></Timer>
        {/* Category Tabs */}
        <div >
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
          ) : bigSave.length ? (
            bigSave.map((product: BigsaveProduct, index: number) => (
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
            <p className="col-span-full text-center">No Big save data found!</p>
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
