"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api, useSession } from "@/lib/client";
import { Loader, act } from "@/lib/hooks";
export default function Details() {
  const { id } = useParams(); const router = useRouter();
  const { data: s, isPending } = useSession(); const user = s?.user;
  const [item, setItem] = useState(null), [err, setErr] = useState(""), [open, setOpen] = useState(false), [busy, setBusy] = useState(false);
  useEffect(() => { if (!isPending && !user) router.replace("/signin"); }, [isPending, user, router]);
  useEffect(() => { if (user) api(`/api/menu/${id}`).then(setItem).catch((e) => setErr(e.message)); }, [user, id]);
  if (err) return <p className="py-24 text-center text-brand">{err}</p>;
  if (!item) return <Loader />;
  const submit = async (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); setBusy(true);
    await act(() => api("/api/orders", { method: "POST", body: { itemId: id, ...f } }), "Order placed!", () => { setOpen(false); router.push("/dashboard/orders"); });
    setBusy(false);
  };
  const canOrder = user?.role === "customer" && item.status === "approved";
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
      <div className="grid gap-2">{item.images.map((u) => <img key={u} src={u} className="h-64 w-full rounded-xl object-cover" alt="" />)}</div>
      <div>
        <span className="text-sm font-semibold text-brand-orange">{item.category}</span>
        <h1 className="text-3xl font-extrabold">{item.itemName}</h1>
        <p className="my-3">{item.description}</p>
        <p>📍 {item.location}</p><p>🏪 {item.vendor?.businessName || item.vendor?.name}</p>
        <p className="my-3 text-3xl font-extrabold text-brand">${item.price}</p>
        {canOrder ? <button className="btn" onClick={() => setOpen(!open)}>Order</button> : <p className="text-sm text-stone-500">Only customers can order approved items.</p>}
        {open && <form onSubmit={submit} className="mt-4 grid gap-3 rounded-xl bg-white p-4 shadow">
          <input name="deliveryDate" type="date" required min={new Date().toISOString().slice(0, 10)} className="input" />
          <input name="deliveryAddress" required placeholder="Delivery address" className="input" />
          <textarea name="message" placeholder="Special instructions" className="input" />
          <button className="btn" disabled={busy}>{busy ? "Placing…" : "Confirm order"}</button></form>}
      </div>
    </div>
  );
}
