"use client";

import React from "react";
import { useGetCurrentUserSubscriptionQuery, useCancelSubscriptionMutation } from "@/lib/api/subscriptionApi";
import { useGetAllPlansQuery } from "@/lib/api/planApi";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function SubscriptionStatus() {
  const { data: subscriptionResponse, isLoading: subscriptionLoading } = useGetCurrentUserSubscriptionQuery();
  const { data: plansResponse } = useGetAllPlansQuery();
  const [cancelSubscription, { isLoading: cancelLoading }] = useCancelSubscriptionMutation();

  if (subscriptionLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <LoadingSpinner />
      </div>
    );
  }

  const subscription = subscriptionResponse?.data;
  const plans = plansResponse?.data || [];
  const currentPlan = plans.find(plan => plan.id === subscription?.plan_id);

  if (!subscription) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body text-center">
          <h2 className="card-title justify-center">No Active Subscription</h2>
          <p className="text-base-content/70">You don't have an active subscription yet.</p>
          <div className="card-actions justify-center">
            <a href="/plans" className="btn btn-primary">
              View Plans
            </a>
          </div>
        </div>
      </div>
    );
  }

  const handleCancelSubscription = async () => {
    if (confirm("Are you sure you want to cancel your subscription? It will remain active until the end of your current billing period.")) {
      try {
        await cancelSubscription().unwrap();
      } catch (error) {
        console.error("Failed to cancel subscription:", error);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className="space-y-6">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl">
            Current Subscription
            {subscription.cancel_at_period_end && (
              <div className="badge badge-warning">Cancelling</div>
            )}
          </h2>

          {currentPlan && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">{currentPlan.name}</h3>
                <p className="text-base-content/70 mb-4">{currentPlan.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monthly Price:</span>
                    <span className="font-semibold">{formatPrice(currentPlan.monthly_price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Yearly Price:</span>
                    <span className="font-semibold">{formatPrice(currentPlan.yearly_price)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Plan Features:</h4>
                <div className="space-y-1 text-sm">
                  <div>📁 {currentPlan.max_projects} projects</div>
                  <div>🚀 {currentPlan.max_deployments_per_month} deployments/month</div>
                  <div>⏱️ {currentPlan.max_build_minutes_per_month} build minutes/month</div>
                  <div>📊 {currentPlan.max_bandwidth_gb_per_month}GB bandwidth/month</div>
                  <div>💾 {currentPlan.max_storage_gb}GB storage</div>
                  <div>🗄️ {currentPlan.max_databases} databases</div>
                  <div>👥 {currentPlan.max_team_members} team members</div>
                  <div>🌐 {currentPlan.custom_domains_included} custom domains</div>
                  {currentPlan.ssl_certificates_included && <div>🔒 SSL certificates included</div>}
                  {currentPlan.priority_support && <div>⚡ Priority support</div>}
                </div>
              </div>
            </div>
          )}

          <div className="divider"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Billing Period</h4>
              <div className="space-y-1">
                <div>
                  <span className="text-base-content/70">Started:</span> {formatDate(subscription.current_period_start)}
                </div>
                <div>
                  <span className="text-base-content/70">Ends:</span> {formatDate(subscription.current_period_end)}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Status</h4>
              <div className="space-y-1">
                <div>
                  <span className="text-base-content/70">Created:</span> {formatDate(subscription.created_at)}
                </div>
                <div>
                  <span className="text-base-content/70">Cancel at period end:</span>{" "}
                  <span className={subscription.cancel_at_period_end ? "text-warning" : "text-success"}>
                    {subscription.cancel_at_period_end ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="card-actions justify-end mt-6">
            <a href="/plans" className="btn btn-outline">
              Change Plan
            </a>
            {!subscription.cancel_at_period_end && (
              <button 
                className={`btn btn-error ${cancelLoading ? 'loading' : ''}`}
                onClick={handleCancelSubscription}
                disabled={cancelLoading}
              >
                {cancelLoading ? 'Cancelling...' : 'Cancel Subscription'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}