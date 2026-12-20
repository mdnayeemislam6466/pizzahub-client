"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import ItemCard from "@/components/ItemCard";
import { useEffect, useState } from "react";
const CATS = ["Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas", "Sides & Appetizers", "Beverages & Desserts"];
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };
export default function Home() {
  const [items, setItems] = useState(null);
  useEffect(() => { fetch(process.env.NEXT_PUBLIC_API_URL + "/api/menu/featured").then((r) => r.json()).then(setItems).catch(() => setItems([])); }, []);
  return (
    <>
      <section className="bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(120,15,10,.75),rgba(120,15,10,.75)),url(https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600)" }}>
        <motion.div {...fade} className="mx-auto max-w-6xl px-4 py-28 text-white">
          <h1 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">Hot & Fresh Pizza Delivered to Your Door</h1>
          <p className="mt-4 max-w-xl text-lg">Discover local pizza shops, browse their menus and order in a few taps.</p>
          <Link href="/menu" className="btn mt-8 !bg-brand-orange">Explore Pizza Menu</Link>
        </motion.div>
      </section>
      <Sec title="Featured Menu Items">
        {items === null ? <p>Loading…</p> : items.length === 0 ? <p>No items yet.</p> :
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((i) => <ItemCard key={i._id} item={i} />)}</div>}
      </Sec>
      <Sec title="Pizza Categories">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{CATS.map((c) => <Link key={c} href={`/menu?category=${encodeURIComponent(c)}`} className="rounded-xl bg-white p-6 text-center font-bold text-brand shadow hover:bg-brand hover:text-white">🍕 {c}</Link>)}</div>
      </Sec>
      <Sec title="Why Choose PizzaHub?">
        <div className="grid gap-4 md:grid-cols-3">{[["Local shops", "Support restaurants in your area."], ["Easy ordering", "Pick a date, add an address, done."], ["Trusted vendors", "Every menu item is reviewed by our admins."]].map(([t, d]) => <div key={t} className="rounded-xl bg-white p-6 shadow"><h3 className="font-bold text-brand">{t}</h3><p className="mt-1 text-sm">{d}</p></div>)}</div>
      </Sec>
      <Sec title="How PizzaHub Works">
        <div className="grid gap-4 md:grid-cols-3">{["1. Browse the menu", "2. Place your order", "3. Track it until it arrives"].map((t) => <div key={t} className="rounded-xl bg-brand p-6 text-center font-bold text-white">{t}</div>)}</div>
      </Sec>
    </>
  );
}
const Sec = ({ title, children }) => <motion.section {...fade} className="mx-auto max-w-6xl px-4 pt-14"><h2 className="h2">{title}</h2>{children}</motion.section>;
