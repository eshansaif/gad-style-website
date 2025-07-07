import { Product } from "@/src/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Use environment variables
const BASE_API_URL = process.env.NEXT_PUBLIC_API!;
const DEFAULT_USER_ID = process.env.NEXT_PUBLIC_USER_ID!;

export const categoriesApi = createApi({
  reducerPath: "categoriesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/public`,
  }),
  tagTypes: ["Category"],
  endpoints: (builder) => ({
    // New Arrivals: uses userId from argument or env
    getCategories: builder.query<Product[], string | void>({
      query: () => {
        // const id = userId || DEFAULT_USER_ID;
        return `categories/${DEFAULT_USER_ID}`;
      },
      providesTags: ["Category"],
    }),

    // getProductDetails: builder.query<Product, string>({
    //   query: (id) => `products-detail/${id}`,
    //   providesTags: (result, error, id) => [{ type: "Category", id  }],
    // }),

  

    
  }),
});

export const {
  useGetCategoriesQuery,
//   useGetProductDetailsQuery
} = categoriesApi;
