import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface SearchParams {
  keyword: string;
  page: number;
  limit: number;
  userId?: number;
}

export interface SearchResponse {
  data: {
    data: {
      data: any[];
      last_page: number;
    };
  };
  filter_options?: Record<string, any>;
}

export const searchApi = createApi({
  reducerPath: "searchApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API,
  }),
  tagTypes: ["SearchResults"],

  endpoints: (builder) => ({
    getSearchProducts: builder.query<SearchResponse, SearchParams>({
      query: ({ keyword, page, limit, userId = 215 }) => ({
        url: "/public/search-product",
        method: "POST",
        body: {
          keyword,
          user_id: userId,
          limit,
          page,
        },
      }),
      keepUnusedDataFor: 60, // cache pages for 60 seconds
      providesTags: (res, err, arg) => [
        { type: "SearchResults", id: arg.keyword },
      ],
    }),
  }),
});

export const { useGetSearchProductsQuery } = searchApi;
