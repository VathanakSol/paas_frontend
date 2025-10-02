"use client";

import { useGetCurrentUserSubscriptionQuery } from "@/lib/api/subscriptionApi";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import ApiErrorHandler from "@/components/common/ApiErrorHandler";

export default function SubscriptionDashboard() {
  const { 
    data: subscriptionResponse, 
    isLoading, 
    error, 
    refetch 
  } = useGetCurrentUserSubscriptionQuery();

  if (isLoading) {
    return <LoadingSpinner text="Loading subscription details..." />;
  }

  if (error) {
    return (
      <ApiErrorHandler 
        error={error} 
        onRetry={refetch}
        className="max-w-2xl mx-auto"
      />
    );
  }

  const subscription = subscriptionResponse?.data;

  if (!subscription) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No active subscription</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by choosing a plan.</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white shadow-sm rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
          Subscription Details
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Plan ID
            </label>
            <p className="text-sm text-gray-900 font-mono">{subscription.plan_id}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date
            </label>
            <p className="text-sm text-gray-900">{formatDate(subscription.current_period_start)}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Date
            </label>
            <p className="text-sm text-gray-900">{formatDate(subscription.current_period_end)}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Created
            </label>
            <p className="text-sm text-gray-900">{formatDate(subscription.created_at)}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Updated
            </label>
            <p className="text-sm text-gray-900">{formatDate(subscription.updated_at)}</p>
          </div>
        </div>
        
      </div>
    </div>
  );
}