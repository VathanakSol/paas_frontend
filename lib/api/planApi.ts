import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Plan, PlanCreateRequest, BaseResponse } from "../types/plan";
import { API_BASE_URL } from "../utils/api";

export const planApi = createApi({
  reducerPath: "planApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/plan`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Plan"],
  endpoints: (builder) => ({
    getAllPlans: builder.query<BaseResponse<Plan[]>, void>({
      query: () => "/",
      providesTags: ["Plan"],
    }),

    getPlanByName: builder.query<BaseResponse<Plan>, string>({
      query: (name) => `/${name}`,
      providesTags: (result, error, name) => [{ type: "Plan", id: name }],
    }),

    createPlan: builder.mutation<BaseResponse<Plan>, PlanCreateRequest>({
      query: (planData) => ({
        url: "/",
        method: "POST",
        body: planData,
      }),
      invalidatesTags: ["Plan"],
    }),
  }),
});

export const {
  useGetAllPlansQuery,
  useGetPlanByNameQuery,
  useCreatePlanMutation,
} = planApi;