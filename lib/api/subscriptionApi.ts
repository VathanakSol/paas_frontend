import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { 
  Subscription, 
  SubscriptionCreateRequest, 
  SubscriptionUpdateRequest, 
  BaseResponse 
} from "../types/subscription";
import { API_BASE_URL } from "../utils/api";

// Enhanced error handling for API responses
const baseQueryWithErrorHandling = fetchBaseQuery({
  baseUrl: `${API_BASE_URL}/api/v1/subscription`,
  credentials: "include",
  prepareHeaders: (headers) => {
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

export const subscriptionApi = createApi({
  reducerPath: "subscriptionApi",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Subscription"],
  endpoints: (builder) => ({
    getCurrentUserSubscription: builder.query<BaseResponse<Subscription>, void>({
      query: () => "/",
      providesTags: ["Subscription"],
    }),

    createSubscription: builder.mutation<BaseResponse<Subscription>, SubscriptionCreateRequest>({
      query: (subscriptionData) => ({
        url: "/",
        method: "POST",
        body: subscriptionData,
      }),
      invalidatesTags: ["Subscription"],
    }),

    updateSubscription: builder.mutation<BaseResponse<Subscription>, SubscriptionUpdateRequest>({
      query: (updateData) => ({
        url: "/",
        method: "PUT",
        body: updateData,
      }),
      invalidatesTags: ["Subscription"],
    }),

    cancelSubscription: builder.mutation<BaseResponse<Subscription>, void>({
      query: () => ({
        url: "/cancel",
        method: "DELETE",
      }),
      invalidatesTags: ["Subscription"],
    }),
  }),
});

export const {
  useGetCurrentUserSubscriptionQuery,
  useCreateSubscriptionMutation,
  useUpdateSubscriptionMutation,
  useCancelSubscriptionMutation,
} = subscriptionApi;