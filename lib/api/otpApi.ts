import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../utils/api";

interface BaseResponse<T> {
  message: string;
  data: T;
}

interface OTPStatusResponse {
  has_valid_otp: boolean;
  is_email_verified: boolean;
  expires_at: string | null;
}

interface OTPSendResponse {
  email: string;
  expires_in_minutes: number;
}

interface OTPVerifyResponse {
  verified: boolean;
  user_id: string;
}

interface OTPVerifyRequest {
  email: string;
  otp_code: string;
}

interface OTPSendByEmailRequest {
  email: string;
}

export const otpApi = createApi({
  reducerPath: "otpApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/auth`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["OTP"],
  endpoints: (builder) => ({
    sendOTP: builder.mutation<BaseResponse<OTPSendResponse>, void>({
      query: () => ({
        url: "/send-otp",
        method: "POST",
        body: {},
      }),
      invalidatesTags: ["OTP"],
    }),

    verifyOTP: builder.mutation<BaseResponse<OTPVerifyResponse>, OTPVerifyRequest>({
      query: (data) => ({
        url: "/verify-otp",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["OTP"],
    }),

    // Public endpoints for registration flow
    sendOTPByEmail: builder.mutation<BaseResponse<OTPSendResponse>, OTPSendByEmailRequest>({
      query: (data) => ({
        url: "/send-otp-by-email",
        method: "POST",
        body: data,
      }),
    }),

    verifyOTPByEmail: builder.mutation<BaseResponse<OTPVerifyResponse & { email: string }>, OTPVerifyRequest>({
      query: (data) => ({
        url: "/verify-otp-by-email",
        method: "POST",
        body: data,
      }),
    }),

    getOTPStatus: builder.query<BaseResponse<OTPStatusResponse>, void>({
      query: () => "/otp-status",
      providesTags: ["OTP"],
    }),
  }),
});

export const {
  useSendOTPMutation,
  useVerifyOTPMutation,
  useSendOTPByEmailMutation,
  useVerifyOTPByEmailMutation,
  useGetOTPStatusQuery,
} = otpApi;