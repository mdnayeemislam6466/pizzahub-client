"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ItemCard from "@/components/ItemCard";
import { Loader } from "@/lib/hooks";
const CATS = ["Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas", "Sides & Appetizers", "Beverages & Desserts"];
function Browse() {
  const sp = useSearchParams();
  const [f, setF] = useState({ q: "", category: sp.get("category") || "", location: "", sort: "newest" });
  const [res, setRes] = useState(null);
  useEffect(() => {
    setRes(null);
    const t = setTimeout(() => { const p = new URLSearchParams(Object.entries(f).filter(([, v]) => v)); fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/menu?${p}`).then((r) => r.json()).then(setRes).catch(() => setRes({ items: [] })); }, 300);
    return () => clearTimeout(t);
  }, [f]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="h2">Browse Menu</h1>
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input className="input" placeholder="Search pizzas…" value={f.q} onChange={set("q")} />
        <select className="input" value={f.category} onChange={set("category")}><option value="">All categories</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <input className="input" placeholder="Location" value={f.location} onChange={set("location")} />
        <select className="input" value={f.sort} onChange={set("sort")}><option value="newest">Newest</option><option value="price_asc">Price: low → high</option><option value="price_desc">Price: high → low</option></select>
      </div>
      {!res ? <Loader /> : res.items.length === 0 ? <p className="py-16 text-center">No items match your search.</p> :
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{res.items.map((i) => <ItemCard key={i._id} item={i} />)}</div>}
    </div>
  );
}
export default function Page() { return <Suspense fallback={<Loader />}><Browse /></Suspense>; }
