"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function RoleGuard({ allowedRoles, children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace(`/sign-in?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    const userRole = session.user.role || "customer";
    if (allowedRoles && !allowedRoles.includes(userRole)) {
      toast.error("Access denied for your account role.");
      router.replace(`/dashboard/${userRole}`);
    }
  }, [isPending, session, allowedRoles, router, pathname]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session?.user) return null;

  return <>{children}</>;
}