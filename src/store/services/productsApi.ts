import { Product } from "@/src/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Use environment variables
const BASE_API_URL = process.env.NEXT_PUBLIC_API!;
const DEFAULT_USER_ID = process.env.NEXT_PUBLIC_USER_ID!;

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/public`,
  }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    // New Arrivals: uses userId from argument or env
    getNewArrivals: builder.query<Product[], string | void>({
      query: () => {
        // const id = userId || DEFAULT_USER_ID;
        return `new-arrivals/${DEFAULT_USER_ID}`;
      },
      providesTags: ["Product"],
    }),

    getProductDetails: builder.query<Product, string>({
      query: (id) => `products-detail/${id}`,
      providesTags: (result, error, id) => [{ type: "Product", id  }],
    }),

  

    
  }),
});

export const {
  useGetNewArrivalsQuery,
  useGetProductDetailsQuery
} = productsApi;
