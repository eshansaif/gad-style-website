import React from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import InfiniteProducts from "../InfiniteProducts";
import { getFeaturedCategories, getProducts } from "@/lib/api";

export default async function InfiniteProductWrapper() {
  const queryClient = new QueryClient();
  const defaultCategory = 0;
  await Promise.all([
    queryClient.prefetchInfiniteQuery({
      queryKey: ["products", "infinite", defaultCategory],
      queryFn: (context) => getProducts(context.pageParam, defaultCategory),
      initialPageParam: 1,
    }),
    queryClient.fetchQuery({
      queryKey: ["featured_categories"],
      queryFn: getFeaturedCategories,
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <InfiniteProducts />
    </HydrationBoundary>
  );
}
