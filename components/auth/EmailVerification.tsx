"use client";

import { useState } from "react";
import { useSendOTPByEmailMutation, useVerifyOTPByEmailMutation } from "@/lib/api/otpApi";

interface EmailVerificationProps {
  email: string;
  onVerificationSuccess?: () => void;
  onVerificationError?: (error: string) => void;
  onBackToLogin?: () => void;
}

export default function EmailVerification({ 
  email,
  onVerificationSuccess, 
  onVerificationError,
  onBackToLogin
}: EmailVerificationProps) {
  const [otpCode, setOtpCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [sendOTPByEmail, { isLoading: isSending }] = useSendOTPByEmailMutation();
  const [verifyOTPByEmail, { isLoading: isVerifying }] = useVerifyOTPByEmailMutation();

  const handleSendOTP = async () => {
    try {
      setIsLoading(true);
      const result = await sendOTPByEmail({ email }).unwrap();
      alert(`OTP sent to ${result.data.email}. Check your email!`);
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
      const result = await verifyOTPByEmail({ email, otp_code: otpCode }).unwrap();
      alert("Email verified successfully! You can now log in.");
      onVerificationSuccess?.();
    } catch (error: any) {
      const errorMessage = error?.data?.detail || "Invalid or expired OTP code";
      onVerificationError?.(errorMessage);
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Verify Your Email
      </h2>
      
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-800">
              We've sent a verification code to <strong>{email}</strong>
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <div>
            <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
              Enter 6-digit verification code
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
            {isVerifying ? "Verifying..." : "Verify Email"}
          </button>
        </form>
        
        <div className="text-center space-y-2">
          <button
            type="button"
            onClick={handleSendOTP}
            disabled={isSending || isLoading}
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            {isSending ? "Sending..." : "Resend verification code"}
          </button>
          
          <div>
            <button
              type="button"
              onClick={onBackToLogin}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Back to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}