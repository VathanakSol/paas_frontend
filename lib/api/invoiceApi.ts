import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../utils/api";
import type { Invoice, InvoiceCreateRequest, BaseResponse } from "../types/invoice";

export const invoiceApi = createApi({
  reducerPath: "invoiceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/invoice`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Invoice"],
  endpoints: (builder) => ({
    getCurrentUserInvoices: builder.query<BaseResponse<Invoice[]>, void>({
      query: () => "/",
      providesTags: ["Invoice"],
    }),

    createInvoice: builder.mutation<BaseResponse<Invoice>, InvoiceCreateRequest>({
      query: (invoiceData) => ({
        url: "/",
        method: "POST",
        body: invoiceData,
      }),
      invalidatesTags: ["Invoice"],
    }),
  }),
});

export const {
  useGetCurrentUserInvoicesQuery,
  useCreateInvoiceMutation,
} = invoiceApi;