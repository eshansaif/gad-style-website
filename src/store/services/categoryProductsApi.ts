import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface FilterParams {
  id: string;
  type: "category" | "subcategory" | "childcategory";
  page?: number;
  per_page?: number;
  sort_by?: string;
  min_price?: number;
  max_price?: number;
  brand_id?: string;
  attribute_value_ids?: string[];
}

export const categoryProductsApi = createApi({
  reducerPath: "categoryProductsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API,
  }),
  tagTypes: ["CategoryProducts"],

  endpoints: (builder) => ({
    // --- base data + filter options (for page load)
    getCategoryProducts: builder.query<
      any,
      { id: string; page?: number; limit?: number }
    >({
      query: ({ id, page = 1, limit = 20 }) =>
        `/public/categorywise-products/${id}?page=${page}&limit=${limit}`,
    }),
    getSubcategoryProducts: builder.query<
      any,
      { id: string; page?: number; limit?: number }
    >({
      query: ({ id, page = 1, limit = 20 }) =>
        `/public/subcategorywise-products/${id}?page=${page}&limit=${limit}`,
    }),
    getChildcategoryProducts: builder.query<
      any,
      { id: string; page?: number; limit?: number }
    >({
      query: ({ id, page = 1, limit = 20 }) =>
        `/public/childcategorywise-products/${id}?page=${page}&limit=${limit}`,
    }),

    // --- filtered products call (shared API)
    getFilteredCategoryProducts: builder.query<any, FilterParams>({
      query: ({
        id,
        type,
        page = 1,
        per_page = 20,
        sort_by = "latest",
        min_price = 0,
        max_price = 100000,
        brand_id,
        attribute_value_ids = [],
      }) => {
        const params = new URLSearchParams({
          user_id: "215",
          page: String(page),
          per_page: String(per_page),
          sort_by,
          min_price: String(min_price),
          max_price: String(max_price),
        });
        if (brand_id) params.append("brand_id", brand_id);
        attribute_value_ids.forEach((a) =>
          params.append("attribute_value_ids[]", a)
        );

        return {
          url: `/publlic/filter-products?${params.toString()}&${type}_id=${id}`,
          method: "GET",
        };
      },
    }),
  }),
});

export const {
  useGetCategoryProductsQuery,
  useGetSubcategoryProductsQuery,
  useGetChildcategoryProductsQuery,
  useGetFilteredCategoryProductsQuery,
} = categoryProductsApi;
