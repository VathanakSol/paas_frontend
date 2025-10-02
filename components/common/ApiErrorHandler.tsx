"use client";

import { useState } from "react";

interface ApiError {
  status?: number;
  data?: {
    detail?: string;
    message?: string;
  };
}

interface ApiErrorHandlerProps {
  error: ApiError | any;
  onRetry?: () => void;
  className?: string;
}

export default function ApiErrorHandler({ 
  error, 
  onRetry, 
  className = "" 
}: ApiErrorHandlerProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    if (onRetry) {
      setIsRetrying(true);
      try {
        await onRetry();
      } finally {
        setIsRetrying(false);
      }
    }
  };

  const getErrorMessage = () => {
    if (error?.data?.detail) return error.data.detail;
    if (error?.data?.message) return error.data.message;
    if (error?.message) return error.message;
    
    // Handle different HTTP status codes
    switch (error?.status) {
      case 400:
        return "Bad request. Please check your input and try again.";
      case 401:
        return "You are not authorized. Please log in and try again.";
      case 403:
        return "You don't have permission to perform this action.";
      case 404:
        return "The requested resource was not found.";
      case 422:
        return "Invalid data provided. Please check your input.";
      case 500:
        return "Internal server error. Please try again later.";
      case 503:
        return "Service temporarily unavailable. Please try again later.";
      default:
        return "An unexpected error occurred. Please try again.";
    }
  };

  const getErrorIcon = () => {
    switch (error?.status) {
      case 401:
      case 403:
        return (
          <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 404:
        return (
          <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const getBorderColor = () => {
    switch (error?.status) {
      case 401:
      case 403:
        return "border-yellow-200";
      case 404:
        return "border-blue-200";
      default:
        return "border-red-200";
    }
  };

  const getBackgroundColor = () => {
    switch (error?.status) {
      case 401:
      case 403:
        return "bg-yellow-50";
      case 404:
        return "bg-blue-50";
      default:
        return "bg-red-50";
    }
  };

  const getTextColor = () => {
    switch (error?.status) {
      case 401:
      case 403:
        return "text-yellow-800";
      case 404:
        return "text-blue-800";
      default:
        return "text-red-800";
    }
  };

  return (
    <div className={`${getBackgroundColor()} border ${getBorderColor()} rounded-lg p-4 ${className}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          {getErrorIcon()}
        </div>
        <div className="ml-3 flex-1">
          <h3 className={`text-sm font-medium ${getTextColor()}`}>
            Error {error?.status && `(${error.status})`}
          </h3>
          <div className={`mt-2 text-sm ${getTextColor()}`}>
            <p>{getErrorMessage()}</p>
          </div>
          {onRetry && (
            <div className="mt-4">
              <button
                onClick={handleRetry}
                disabled={isRetrying}
                className={`text-sm font-medium ${getTextColor()} hover:opacity-75 underline disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isRetrying ? "Retrying..." : "Try Again"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}