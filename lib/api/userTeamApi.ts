import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { UserTeam, UserTeamCreate, UserTeamUpdate, UserTeamResponse } from "../types/userTeam";
import { API_BASE_URL } from "../utils/api";

export const userTeamApi = createApi({
  reducerPath: "userTeamApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/user-team`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["UserTeam"],
  endpoints: (builder) => ({
    getAllUserTeams: builder.query<UserTeamResponse<UserTeam[]>, void>({
      query: () => "/",
      providesTags: ["UserTeam"],
    }),

    getMyTeams: builder.query<UserTeamResponse<UserTeam[]>, void>({
      query: () => "/my-teams",
      providesTags: ["UserTeam"],
    }),

    getUserTeamById: builder.query<UserTeamResponse<UserTeam>, string>({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "UserTeam", id }],
    }),

    createUserTeam: builder.mutation<UserTeamResponse<UserTeam>, UserTeamCreate>({
      query: (userTeam) => ({
        url: "/",
        method: "POST",
        body: userTeam,
      }),
      invalidatesTags: ["UserTeam"],
    }),

    updateUserTeam: builder.mutation<UserTeamResponse<UserTeam>, { id: string; data: UserTeamUpdate }>({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        "UserTeam",
        { type: "UserTeam", id },
      ],
    }),

    deleteUserTeam: builder.mutation<UserTeamResponse<UserTeam>, string>({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["UserTeam"],
    }),
  }),
});

export const {
  useGetAllUserTeamsQuery,
  useGetMyTeamsQuery,
  useGetUserTeamByIdQuery,
  useCreateUserTeamMutation,
  useUpdateUserTeamMutation,
  useDeleteUserTeamMutation,
} = userTeamApi;