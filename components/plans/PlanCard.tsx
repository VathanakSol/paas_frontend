"use client";

import React from "react";
import { Plan } from "@/lib/types/plan";
import { useCreateSubscriptionMutation } from "@/lib/api/subscriptionApi";

interface PlanCardProps {
  plan: Plan;
  isCurrentPlan?: boolean;
  onSubscribe?: (planId: string) => void;
}

export default function PlanCard({ plan, isCurrentPlan = false, onSubscribe }: PlanCardProps) {
  const [createSubscription, { isLoading }] = useCreateSubscriptionMutation();

  const handleSubscribe = async () => {
    if (onSubscribe) {
      onSubscribe(plan.id);
    } else {
      try {
        await createSubscription({ plan_id: plan.id }).unwrap();
      } catch (error) {
        console.error("Failed to create subscription:", error);
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className={`card bg-base-100 shadow-xl ${isCurrentPlan ? 'ring-2 ring-primary' : ''}`}>
      <div className="card-body">
        <h2 className="card-title text-2xl">
          {plan.name}
          {isCurrentPlan && <div className="badge badge-primary">Current Plan</div>}
        </h2>
        
        {plan.description && (
          <p className="text-base-content/70">{plan.description}</p>
        )}

        <div className="my-4">
          <div className="text-3xl font-bold">
            {formatPrice(plan.monthly_price)}
            <span className="text-lg font-normal text-base-content/70">/month</span>
          </div>
          <div className="text-sm text-base-content/70">
            or {formatPrice(plan.yearly_price)}/year
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm">📁 {plan.max_projects} projects</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">🚀 {plan.max_deployments_per_month} deployments/month</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">⏱️ {plan.max_build_minutes_per_month} build minutes/month</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">📊 {plan.max_bandwidth_gb_per_month}GB bandwidth/month</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">💾 {plan.max_storage_gb}GB storage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">🗄️ {plan.max_databases} databases</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">👥 {plan.max_team_members} team members</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">🌐 {plan.custom_domains_included} custom domains</span>
          </div>
          {plan.ssl_certificates_included && (
            <div className="flex items-center gap-2">
              <span className="text-sm">🔒 SSL certificates included</span>
            </div>
          )}
          {plan.priority_support && (
            <div className="flex items-center gap-2">
              <span className="text-sm">⚡ Priority support</span>
            </div>
          )}
        </div>

        <div className="card-actions justify-end mt-6">
          {isCurrentPlan ? (
            <button className="btn btn-primary" disabled>
              Current Plan
            </button>
          ) : (
            <button 
              className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
              onClick={handleSubscribe}
              disabled={isLoading}
            >
              {isLoading ? 'Subscribing...' : 'Subscribe'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}