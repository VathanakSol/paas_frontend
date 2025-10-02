"use client";

import React from "react";
import { useGetAllPlansQuery } from "@/lib/api/planApi";
import { useGetCurrentUserSubscriptionQuery } from "@/lib/api/subscriptionApi";
import PlanCard from "./PlanCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function PlanList() {
  const {
    data: plansResponse,
    isLoading: plansLoading,
    error: plansError,
  } = useGetAllPlansQuery();
  const { data: subscriptionResponse } = useGetCurrentUserSubscriptionQuery();

  if (plansLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (plansError) {
    return (
      <div className="alert alert-error">
        <span>Failed to load plans. Please try again later.</span>
      </div>
    );
  }

  const plans = plansResponse?.data || [];
  const currentSubscription = subscriptionResponse?.data;

  if (plans.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold text-base-content/70">
          No plans available
        </h3>
        <p className="text-base-content/50">
          Check back later for available subscription plans.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
        <p className="text-xl text-base-content/70">
          Select the perfect plan for your needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            isCurrentPlan={currentSubscription?.plan_id === plan.id}
          />
        ))}
      </div>
    </div>
  );
}
