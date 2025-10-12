import React from 'react'
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import InfiniteProducts from '../InfiniteProducts';
import { getFeaturedCategories, getProducts } from '@/lib/api';



export default async function InfiniteProduct() {
  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey : ['products','infinite'],
    queryFn : getProducts,
    initialPageParam : 1
  })

  await queryClient.fetchQuery({
    queryKey : ['featured_categories'],
    queryFn : getFeaturedCategories
  })

  return <HydrationBoundary state={dehydrate(queryClient)}>
    <InfiniteProducts />
  </HydrationBoundary>;
}
