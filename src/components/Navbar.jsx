"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { Pizza, Sun, Moon, LayoutDashboard, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem("pizzahub_theme") === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("pizzahub_theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  const role = session?.user?.role || "customer";

  const handleLogout = async () => {
    if (session?.user?.email) {
      localStorage.removeItem(`pizzahub_jwt_${session.user.email}`);
    }
    await signOut();
    toast.success("Signed out successfully");
    router.push("/sign-in");
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF9]/95 dark:bg-zinc-950/95 backdrop-blur border-b border-orange-100 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold text-red-600">
          <Pizza className="w-7 h-7 text-orange-500" />
          <span>PizzaHub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-red-600 transition">Home</Link>
          <Link href="/menu" className="hover:text-red-600 transition">Browse Menu</Link>
          {session?.user && (
            <Link href={`/dashboard/${role}`} className="hover:text-red-600 transition">
              Dashboard
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full hover:bg-orange-100 dark:hover:bg-zinc-800 transition"
          >
            {dark ? <Sun className="w-5 h-5 text-orange-400" /> : <Moon className="w-5 h-5 text-zinc-700" />}
          </button>

          {isPending ? (
            <div className="w-6 h-6 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
          ) : session?.user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 p-1 pr-3 rounded-full border border-orange-200 dark:border-zinc-700">
                <img
                  src={session.user.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt={session.user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm font-semibold hidden sm:inline">{session.user.name}</span>
              </button>

              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-zinc-900 border border-orange-100 dark:border-zinc-800 rounded-xl shadow-lg p-2 hidden group-hover:block">
                <Link
                  href={`/dashboard/${role}`}
                  className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-orange-50 dark:hover:bg-zinc-800"
                >
                  <LayoutDashboard className="w-4 h-4 text-orange-500" /> Dashboard
                </Link>
                <Link
                  href={`/dashboard/${role}/profile`}
                  className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-orange-50 dark:hover:bg-zinc-800"
                >
                  <User className="w-4 h-4 text-orange-500" /> Profile Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-zinc-800"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/sign-in"
                className="px-4 py-2 text-sm font-semibold rounded-lg border border-red-600 text-red-600 hover:bg-red-50 transition"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}