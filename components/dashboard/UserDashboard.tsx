"use client";

import { useState } from "react";
import OTPVerification from "@/components/auth/OTPVerification";
import SubscriptionDashboard from "@/components/subscription/SubscriptionDashboard";
import InvoiceList from "@/components/invoice/InvoiceList";
import { useGetOTPStatusQuery } from "@/lib/api/otpApi";

type TabType = "overview" | "subscription" | "invoices" | "verification";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const { data: otpStatus } = useGetOTPStatusQuery();

  const tabs = [
    { id: "overview", name: "Overview", icon: "📊" },
    { id: "subscription", name: "Subscription", icon: "💳" },
    { id: "invoices", name: "Invoices", icon: "📄" },
    { id: "verification", name: "Email Verification", icon: "✉️" },
  ];

  const isEmailVerified = otpStatus?.data?.is_email_verified;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your account, subscription, and billing.</p>
        </div>

        {/* Email Verification Alert */}
        {!isEmailVerified && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Email verification required
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>Please verify your email address to access all features.</p>
                </div>
                <div className="mt-4">
                  <button
                    onClick={() => setActiveTab("verification")}
                    className="text-sm font-medium text-yellow-800 hover:text-yellow-900 underline"
                  >
                    Verify now →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Account Status</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Email Verification</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      isEmailVerified 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {isEmailVerified ? "Verified" : "Pending"}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveTab("subscription")}
                    className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md"
                  >
                    View Subscription Details
                  </button>
                  <button
                    onClick={() => setActiveTab("invoices")}
                    className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md"
                  >
                    View Invoices
                  </button>
                  {!isEmailVerified && (
                    <button
                      onClick={() => setActiveTab("verification")}
                      className="w-full text-left px-3 py-2 text-sm text-yellow-600 hover:bg-yellow-50 rounded-md"
                    >
                      Verify Email Address
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "subscription" && <SubscriptionDashboard />}

          {activeTab === "invoices" && <InvoiceList />}

          {activeTab === "verification" && (
            <div className="max-w-md mx-auto">
              <OTPVerification
                onVerificationSuccess={() => {
                  alert("Email verified successfully!");
                  setActiveTab("overview");
                }}
                onVerificationError={(error) => {
                  console.error("Verification error:", error);
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}