import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Team, TeamCreate, TeamPatch, TeamResponse } from "../types/team";
import { API_BASE_URL } from "../utils/api";

export const teamApi = createApi({
  reducerPath: "teamApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/team`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Team"],
  endpoints: (builder) => ({
    getMyTeams: builder.query<TeamResponse<Team[]>, void>({
      query: () => "/",
      providesTags: ["Team"],
    }),

    getTeamBySlug: builder.query<TeamResponse<Team>, string>({
      query: (slug) => `/${slug}`,
      providesTags: (result, error, slug) => [{ type: "Team", id: slug }],
    }),

    createTeam: builder.mutation<TeamResponse<Team>, TeamCreate>({
      query: (team) => ({
        url: "/create",
        method: "POST",
        body: team,
      }),
      invalidatesTags: ["Team"],
    }),

    updateTeam: builder.mutation<TeamResponse<Team>, { slug: string; data: TeamPatch }>({
      query: ({ slug, data }) => ({
        url: `/${slug}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { slug }) => [
        "Team",
        { type: "Team", id: slug },
      ],
    }),

    deleteTeam: builder.mutation<TeamResponse<any>, string>({
      query: (slug) => ({
        url: `/${slug}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Team"],
    }),
  }),
});

export const {
  useGetMyTeamsQuery,
  useGetTeamBySlugQuery,
  useCreateTeamMutation,
  useUpdateTeamMutation,
  useDeleteTeamMutation,
} = teamApi;