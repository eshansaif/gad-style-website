"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import FlashDealsCard from "@/components/FlashDealsCard";
import CategoryTabs from "@/components/CategoryTabs";
import { getCampaigns } from "@/lib/api";
import Timer from "@/components/Timer";
import { useSearchParams } from "next/navigation";

type EventProduct = {
  id: number;
  [key: string]: any;
};

export default function EventPageClient() {
  const [event, setEvent] = useState<EventProduct[]>([]);
  const [eventData, setEventData] = useState<EventProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategoryId, setActiveCategoryId] = useState<number>(0);
  const tabsRef = useRef<HTMLDivElement | null>(null);
   const searchParams = useSearchParams();

  const keyword = searchParams.get("keyword") || ""; // get the keyword or empty string
const category = keyword.split(" ")[0].toLowerCase(); // take first word and convert to lowercase

// console.log(category);

// console.log(eventData);
  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      try {
        const res = await getCampaigns();
        const campaigns = res?.campaigns?.data ?? [];
        console.log(campaigns);
        const event = campaigns.find((c: any) =>
          c?.name?.toLowerCase().includes(category)
        );

        if (event?.products) {
          if (activeCategoryId === 0) {
            setEventData(event);
            setEvent(event.products);
          } else {
            // Filter products by selected category if category exists
            const filtered = event.products.filter(
              (p: any) => p.category_id === activeCategoryId
            );
            setEvent(filtered);
          }
        } else {
          setEvent([]);
        }
      } catch (err) {
        console.error(err);
        setEvent([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [activeCategoryId]);

  return (
    <div className="">

        <Timer data={eventData}></Timer>
        {/* Category Tabs */}
        <div >
  <CategoryTabs
    activeCategoryId={activeCategoryId}
    setActiveCategoryId={setActiveCategoryId}
    tabsRef={tabsRef}
  />
</div>

      <div className="container">

      
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 mb-5 lg:grid-cols-5 2xl:grid-cols-6 gap-3 mt-4">
          {loading ? (
            <LoaderCircle className="mx-auto animate-spin text-red-500 col-span-full" size={40} />
          ) : event.length ? (
            event.map((product: EventProduct, index: number) => (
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
            <p className="col-span-full text-center">No event data found!</p>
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