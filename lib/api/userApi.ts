import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { User, UserCreate, UserResponse } from "../types/user";
import { API_BASE_URL } from "../utils/api";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/user`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getAllUsers: builder.query<User[], void>({
      query: () => "/",
      providesTags: ["User"],
    }),

    getUserByUsername: builder.query<UserResponse<User>, string>({
      query: (username) => `/username/${username}`,
      providesTags: (result, error, username) => [{ type: "User", id: username }],
    }),

    getUserByEmail: builder.query<UserResponse<User>, string>({
      query: (email) => `/email/${email}`,
      providesTags: (result, error, email) => [{ type: "User", id: email }],
    }),

    getUserById: builder.query<UserResponse<User>, string>({
      query: (id) => `/id/${id}`,
      providesTags: (result, error, id) => [{ type: "User", id }],
    }),

    createUser: builder.mutation<UserResponse<User>, UserCreate>({
      query: (user) => ({
        url: "/",
        method: "POST",
        body: user,
      }),
      invalidatesTags: ["User"],
    }),

    deleteUser: builder.mutation<UserResponse<User>, string>({
      query: (username) => ({
        url: `/delete/${username}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useGetUserByUsernameQuery,
  useGetUserByEmailQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useDeleteUserMutation,
} = userApi;