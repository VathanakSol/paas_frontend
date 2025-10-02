import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  User,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../types/auth";
import { API_BASE_URL } from "../utils/api";

interface BaseResponse<T> {
  message: string;
  data: T;
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/auth`,
    credentials: "include", // Include cookies for httpOnly tokens
    prepareHeaders: (headers, { endpoint }) => {
      
      if (endpoint !== "login" && endpoint !== "refresh") {
        headers.set("Content-Type", "application/json");
      }
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    login: builder.mutation<BaseResponse<AuthResponse & { user: User }>, LoginRequest>({
      query: (credentials) => {
        const formData = new URLSearchParams();
        formData.append("username", credentials.username);
        formData.append("password", credentials.password);

        return {
          url: "/login",
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formData,
        };
      },
      invalidatesTags: ["User"],
    }),

    register: builder.mutation<BaseResponse<{ user_id: string; email: string; requires_verification: boolean }>, RegisterRequest>({
      query: (userData) => ({
        url: "/register",
        method: "POST",
        body: userData,
      }),
    }),

    logout: builder.mutation<BaseResponse<{ logged_out: boolean }>, void>({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
      invalidatesTags: ["User"],
      // Reset the entire API cache on logout to ensure clean state
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
        } finally {
          // Reset the API cache regardless of success/failure
          dispatch(authApi.util.resetApiState());
        }
      },
    }),

    getCurrentUser: builder.query<BaseResponse<User>, void>({
      query: () => "/me",
      providesTags: ["User"],
      transformResponse: (response: BaseResponse<User>) => response,
    }),

    refreshToken: builder.mutation<BaseResponse<AuthResponse>, void>({
      query: () => ({
        url: "/refresh",
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useRefreshTokenMutation,
} = authApi;
