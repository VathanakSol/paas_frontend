import SubscriptionStatus from "@/components/subscriptions/SubscriptionStatus";

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">My Subscription</h1>
          <p className="text-xl text-base-content/70">
            Manage your subscription and billing
          </p>
        </div>
        
        <SubscriptionStatus />
      </div>
    </div>
  );
}