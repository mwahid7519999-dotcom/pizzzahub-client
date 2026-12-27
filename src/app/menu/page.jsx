"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, MapPin, Crown } from "lucide-react";

const CATEGORIES = [
  "All",
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export default function BrowseMenuPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category !== "All") params.append("category", category);
      if (location) params.append("location", location);
      if (sort !== "newest") params.append("sort", sort);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/menu-items?${params.toString()}`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
      setLoading(false);
    };
    fetchMenu();
  }, [search, category, location, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-red-600 mb-6">Explore Pizza Menu</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10 bg-orange-50/70 dark:bg-zinc-900 p-4 rounded-xl border border-orange-100 dark:border-zinc-800">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
          <input
            type="text"
            placeholder="Search pizzas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border bg-white dark:bg-zinc-950 text-sm"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border bg-white dark:bg-zinc-950 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Filter by area / city..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="px-3 py-2 rounded-lg border bg-white dark:bg-zinc-950 text-sm"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 rounded-lg border bg-white dark:bg-zinc-950 text-sm"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <p className="text-center text-zinc-500 py-16">No approved pizzas match your filter.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-xl overflow-hidden border border-orange-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between h-full"
            >
              <div>
                <div className="relative h-56 w-full bg-orange-50">
                  <img src={item.images?.[0]} alt={item.itemName} className="w-full h-full object-cover" />
                  {item.isPremiumVendor && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Crown className="w-3 h-3" /> Premium
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-orange-600">{item.category}</span>
                    <span className="text-lg font-extrabold text-red-600">${item.price.toFixed(2)}</span>
                  </div>
                  <h3 className="text-lg font-bold line-clamp-1">{item.itemName}</h3>
                  <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" /> {item.vendorName} • {item.location}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <Link
                  href={`/menu/${item._id}`}
                  className="block text-center w-full py-2.5 rounded-lg bg-red-600 text-white font-semibold text-sm hover:bg-red-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}