import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface UploadResponse {
  success: boolean;
  path: { path: string }[];
}

export interface SaveReviewPayload {
  product_id: number;
  sales_id?: number | null;
  customer_id: number;
  rating: number;
  comment: string; // HTML string
  images?: string[];
}

export const reviewsApi = createApi({
  reducerPath: "reviewsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API, // {{live_url}}
  }),
  endpoints: (builder) => ({
    uploadFiles: builder.mutation<
      UploadResponse,
      { userId: number; files: File[] }
    >({
      query: ({ userId, files }) => {
        const formData = new FormData();
        files.forEach((f) => formData.append("pictures[]", f));
        formData.append("user_id", String(userId));

        return {
          url: "/customer/multiple-file-upload",
          method: "POST",
          body: formData,
        };
      },
    }),

    saveCustomerReview: builder.mutation<any, SaveReviewPayload>({
      query: (payload) => ({
        url: "/api/customer/save-customer-review",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useUploadFilesMutation, useSaveCustomerReviewMutation } =
  reviewsApi;
