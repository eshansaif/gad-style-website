import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface SearchParams {
  keyword: string;
  page?: number;
  limit?: number;
  userId?: number;
}

export interface FilterParams {
  keyword: string;
  page?: number;
  per_page?: number;
  sort_by?: string;
  min_price?: number;
  max_price?: number;
  userId?: number;
  brand_id?: string; // <-- single brand
  attribute_value_ids?: string[]; // <-- multiple attributes
}

export interface SearchResponse {
  data: {
    data: {
      data: any[];
      last_page: number;
    };
  };
  filter_options?: {
    attributes: Record<string, Record<string, string>>;
    brands: Record<string, string>;
    price_range: { min: number; max: number };
  };
}

export interface FilterResponse {
  data: {
    data: any[];
    last_page?: number;
  };
}

export const searchApi = createApi({
  reducerPath: "searchApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API,
  }),
  tagTypes: ["SearchResults"],

  endpoints: (builder) => ({
    // 🔍 Fetch keyword search + filters
    getSearchProducts: builder.query<SearchResponse, SearchParams>({
      query: ({ keyword, page = 1, limit = 20, userId = 215 }) => ({
        url: "/public/search-product",
        method: "POST",
        body: { keyword, user_id: userId, limit, page },
      }),
      keepUnusedDataFor: 60,
    }),

    // 🧮 Filter + sort request
    getFilteredProducts: builder.query<FilterResponse, FilterParams>({
      query: ({
        keyword,
        page = 1,
        per_page = 20,
        sort_by = "latest",
        min_price = 0,
        max_price = 100000000,
        userId = 215,
        brand_id,
        attribute_value_ids = [],
      }) => {
        const params = new URLSearchParams({
          user_id: String(userId),
          keyword,
          page: String(page),
          per_page: String(per_page),
          sort_by,
          min_price: String(min_price),
          max_price: String(max_price),
        });

        if (brand_id) params.append("brand_id", brand_id);
        attribute_value_ids.forEach((id) =>
          params.append("attribute_value_ids[]", id)
        );

        return {
          url: `/publlic/filter-products?${params.toString()}`,
          method: "GET",
        };
      },
      keepUnusedDataFor: 60,
    }),
  }),
});

export const { useGetSearchProductsQuery, useGetFilteredProductsQuery } =
  searchApi;
