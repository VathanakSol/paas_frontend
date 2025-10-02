"use client";

import { useState } from "react";
import { useSendOTPMutation, useVerifyOTPMutation, useGetOTPStatusQuery } from "@/lib/api/otpApi";

interface OTPVerificationProps {
  onVerificationSuccess?: () => void;
  onVerificationError?: (error: string) => void;
}

export default function OTPVerification({ 
  onVerificationSuccess, 
  onVerificationError 
}: OTPVerificationProps) {
  const [otpCode, setOtpCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [sendOTP, { isLoading: isSending }] = useSendOTPMutation();
  const [verifyOTP, { isLoading: isVerifying }] = useVerifyOTPMutation();
  const { data: otpStatus, refetch: refetchStatus } = useGetOTPStatusQuery();

  const handleSendOTP = async () => {
    try {
      setIsLoading(true);
      const result = await sendOTP().unwrap();
      alert(`OTP sent to ${result.data.email}. Check your email!`);
      refetchStatus();
    } catch (error: any) {
      const errorMessage = error?.data?.detail || "Failed to send OTP";
      onVerificationError?.(errorMessage);
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otpCode.length !== 6) {
      alert("Please enter a 6-digit OTP code");
      return;
    }

    try {
      setIsLoading(true);
      const result = await verifyOTP({ otp_code: otpCode }).unwrap();
      alert("Email verified successfully!");
      onVerificationSuccess?.();
      refetchStatus();
    } catch (error: any) {
      const errorMessage = error?.data?.detail || "Invalid or expired OTP code";
      onVerificationError?.(errorMessage);
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const isEmailVerified = otpStatus?.data?.is_email_verified;
  const hasValidOTP = otpStatus?.data?.has_valid_otp;

  if (isEmailVerified) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-green-800">
              Email verified successfully!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Email Verification
      </h2>
      
      <div className="space-y-4">
        {!hasValidOTP ? (
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Click the button below to send an OTP to your email address.
            </p>
            <button
              onClick={handleSendOTP}
              disabled={isSending || isLoading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? "Sending..." : "Send OTP"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                Enter 6-digit OTP code
              </label>
              <input
                type="text"
                id="otp"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="000000"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg tracking-widest"
                maxLength={6}
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isVerifying || isLoading || otpCode.length !== 6}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isVerifying ? "Verifying..." : "Verify OTP"}
            </button>
            
            <div className="text-center">
              <button
                type="button"
                onClick={handleSendOTP}
                disabled={isSending || isLoading}
                className="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Resend OTP
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}