"use client";

import RoleGuard from "@/components/RoleGuard";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import { Check, Crown } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function VendorSubscriptionPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const currentPlan = session?.user?.subscriptionPlan || "free";

  const handleUpgrade = async () => {
    if (!session?.user?.email) return;
    try {
      setLoading(true);
      const data = await apiRequest("/api/vendor/create-checkout-session", session.user.email, {
        method: "POST",
      });
      if (data.url) window.location.href = data.url;
    } catch (err) {
      toast.error(err.message || "Could not start Stripe checkout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RoleGuard allowedRoles={["vendor"]}>
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-extrabold text-red-600 mb-2">Vendor Subscription Plan</h1>
        <p className="text-sm text-zinc-500 mb-8">
          Current Plan: <span className="font-bold uppercase text-orange-600">{currentPlan}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl border bg-white dark:bg-zinc-900">
            <h2 className="text-xl font-bold mb-1">Free Plan</h2>
            <p className="text-3xl font-extrabold mb-4">$0 <span className="text-sm font-normal">/mo</span></p>
            <ul className="space-y-2 text-sm mb-6">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Max 3 active menu items</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Basic vendor dashboard</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Customer order management</li>
            </ul>
          </div>

          <div className="p-6 rounded-xl border-2 border-orange-500 bg-orange-50/40 dark:bg-zinc-900">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xl font-bold">Premium Plan</h2>
              <Crown className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-3xl font-extrabold text-red-600 mb-4">$19.99 <span className="text-sm font-normal text-zinc-500">/mo</span></p>
            <ul className="space-y-2 text-sm mb-6">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Unlimited active menu items</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Verified Premium vendor badge</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Featured homepage placement</li>
            </ul>
            <button
              onClick={handleUpgrade}
              disabled={loading || currentPlan === "premium"}
              className="w-full py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50"
            >
              {currentPlan === "premium" ? "Already Premium" : loading ? "Redirecting to Stripe..." : "Upgrade to Premium"}
            </button>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}