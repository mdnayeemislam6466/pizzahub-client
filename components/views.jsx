"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api, authClient, uploadImage } from "@/lib/client";
import { useApi, act, Loader } from "@/lib/hooks";
const CATS = ["Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas", "Sides & Appetizers", "Beverages & Desserts"];
const Table = ({ head, rows }) => <div className="overflow-x-auto rounded-xl bg-white shadow"><table className="w-full text-left text-sm"><thead className="bg-orange-100"><tr>{head.map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{rows.length ? rows.map((r, i) => <tr key={i} className="border-t">{r.map((c, j) => <td key={j} className="p-3">{c}</td>)}</tr>) : <tr><td className="p-6 text-center" colSpan={head.length}>Nothing here yet.</td></tr>}</tbody></table></div>;
const Stats = ({ s }) => <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{Object.entries(s).map(([k, v]) => <div key={k} className="rounded-xl bg-white p-5 shadow"><p className="text-xs uppercase text-stone-500">{k}</p><p className="text-3xl font-extrabold text-brand">{String(v)}</p></div>)}</div>;
const Badge = ({ s }) => <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold capitalize">{s}</span>;
const Page = ({ title, children }) => <div><h1 className="h2">{title}</h1>{children}</div>;
const Ov = (path, title) => function Overview() { const { data } = useApi(path); return <Page title={title}>{data ? <Stats s={data} /> : <Loader />}</Page>; };

function MyItems() {
  const { data, reload } = useApi("/api/menu/mine");
  if (!data) return <Loader />;
  return <Page title="My Menu Items"><Table head={["Item", "Price", "Status", "Actions"]} rows={data.map((i) => [i.itemName, "$" + i.price, <Badge s={i.status} />, <div className="flex gap-2">
    {["approved", "inactive"].includes(i.status) && <button className="btn-alt" onClick={() => act(() => api(`/api/menu/${i._id}`, { method: "PATCH", body: { status: i.status === "approved" ? "inactive" : "approved" } }), "Updated", reload)}>{i.status === "approved" ? "Deactivate" : "Activate"}</button>}
    <button className="btn-alt" onClick={() => confirm("Delete this item?") && act(() => api(`/api/menu/${i._id}`, { method: "DELETE" }), "Deleted", reload)}>Delete</button></div>])} /></Page>;
}
function AddItem() {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); const form = e.target, f = Object.fromEntries(new FormData(form)); setBusy(true);
    try { if (!form.image.files[0]) throw new Error("Image is required");
      const url = await uploadImage(form.image.files[0]); delete f.image;
      await api("/api/menu", { method: "POST", body: { ...f, price: +f.price, images: [url] } }); toast.success("Submitted for admin review"); form.reset();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };
  return <Page title="Add Menu Item"><form onSubmit={submit} className="grid max-w-xl gap-3 rounded-xl bg-white p-6 shadow">
    <input name="itemName" required placeholder="Item name" className="input" />
    <select name="category" className="input">{CATS.map((c) => <option key={c}>{c}</option>)}</select>
    <textarea name="description" required placeholder="Description (10+ chars)" className="input" />
    <input name="price" type="number" step="0.01" min="0.01" required placeholder="Price" className="input" />
    <input name="location" required placeholder="Location (area / city)" className="input" />
    <input name="image" type="file" accept="image/*" required />
    <button className="btn" disabled={busy}>{busy ? "Uploading…" : "Add item"}</button></form></Page>;
}
function VendorOrders() {
  const { data, reload } = useApi("/api/orders/vendor");
  if (!data) return <Loader />;
  const d = (id, status) => act(() => api(`/api/orders/${id}/decision`, { method: "PATCH", body: { status } }), "Order " + status, reload);
  return <Page title="Customer Orders"><Table head={["Customer", "Item", "Date", "Address", "Message", "Status", ""]} rows={data.map((o) => [o.customer?.name, o.item?.itemName, o.deliveryDate, o.deliveryAddress, o.message, <Badge s={o.status} />,
    o.status === "pending" && <div className="flex gap-2"><button className="btn-alt" onClick={() => d(o._id, "accepted")}>Accept</button><button className="btn-alt" onClick={() => d(o._id, "rejected")}>Reject</button></div>])} /></Page>;
}
function Subscription({ user }) {
  const [busy, setBusy] = useState(false);
  const up = async () => { setBusy(true); try { const { url } = await api("/api/payments/checkout", { method: "POST" }); location.href = url; } catch (e) { toast.error(e.message); setBusy(false); } };
  const premium = user.subscriptionPlan === "premium";
  return <Page title="Subscription"><div className="grid gap-4 md:grid-cols-2">
    <div className="rounded-xl bg-white p-6 shadow"><h3 className="font-bold">Free</h3><p className="text-sm">Max 3 active items, basic dashboard, order management.</p></div>
    <div className="rounded-xl border-2 border-brand-orange bg-white p-6 shadow"><h3 className="font-bold text-brand">Premium</h3><p className="mb-3 text-sm">Unlimited items, Premium badge, featured placement.</p>
      {premium ? <Badge s="Your current plan" /> : <button className="btn" disabled={busy} onClick={up}>{busy ? "Redirecting…" : "Upgrade to Premium"}</button>}</div></div></Page>;
}
function MyOrders() {
  const { data, reload } = useApi("/api/orders/mine");
  if (!data) return <Loader />;
  return <Page title="My Orders"><Table head={["Item", "Vendor", "Delivery", "Address", "Requested", "Status", ""]} rows={data.map((o) => [<div className="flex items-center gap-2"><img src={o.item?.images?.[0]} className="h-10 w-10 rounded object-cover" alt="" />{o.item?.itemName}</div>, o.vendor?.businessName || o.vendor?.name, o.deliveryDate, o.deliveryAddress, new Date(o.createdAt).toLocaleDateString(), <Badge s={o.status} />,
    o.status === "pending" && <button className="btn-alt" onClick={() => act(() => api(`/api/orders/${o._id}/cancel`, { method: "PATCH" }), "Order cancelled", reload)}>Cancel</button>])} /></Page>;
}
function AdminUsers() {
  const [q, setQ] = useState(""), [role, setRole] = useState("");
  const { data, reload } = useApi(`/api/admin/users?q=${encodeURIComponent(q)}&role=${role}`);
  return <Page title="Manage Users"><div className="mb-4 flex gap-3"><input className="input" placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} />
    <select className="input !w-40" value={role} onChange={(e) => setRole(e.target.value)}><option value="">All roles</option><option>vendor</option><option>customer</option><option>admin</option></select></div>
    {!data ? <Loader /> : <Table head={["Name", "Email", "Role", "Plan", ""]} rows={data.map((u) => [u.name, u.email, u.role, u.subscriptionPlan, u.role !== "admin" && <button className="btn-alt" onClick={() => act(() => api(`/api/admin/users/${u._id}/block`, { method: "PATCH", body: { isBlocked: !u.isBlocked } }), u.isBlocked ? "Unblocked" : "Blocked", reload)}>{u.isBlocked ? "Unblock" : "Block"}</button>])} />}</Page>;
}
function AdminMenu() {
  const [status, setStatus] = useState("");
  const { data, reload } = useApi(`/api/admin/menu?status=${status}`);
  const set = (id, s) => act(() => api(`/api/admin/menu/${id}/status`, { method: "PATCH", body: { status: s } }), "Status: " + s, reload);
  return <Page title="Manage Menu Items"><select className="input mb-4 !w-48" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All</option><option>pending</option><option>approved</option><option>rejected</option><option>inactive</option></select>
    {!data ? <Loader /> : <Table head={["Item", "Category", "Price", "Status", "Actions"]} rows={data.map((i) => [i.itemName, i.category, "$" + i.price, <Badge s={i.status} />, <div className="flex flex-wrap gap-2">
      <button className="btn-alt" onClick={() => set(i._id, "approved")}>Approve</button><button className="btn-alt" onClick={() => set(i._id, "rejected")}>Reject</button><button className="btn-alt" onClick={() => set(i._id, "inactive")}>Inactive</button>
      <button className="btn-alt" onClick={() => confirm("Delete?") && act(() => api(`/api/menu/${i._id}`, { method: "DELETE" }), "Deleted", reload)}>Delete</button></div>])} />}</Page>;
}
function Transactions() {
  const { data } = useApi("/api/admin/transactions");
  if (!data) return <Loader />;
  return <Page title="Transactions"><Table head={["Vendor", "Plan", "Amount", "Status", "Date"]} rows={data.map((t) => [t.vendor?.name, t.plan, `${t.amount} ${t.currency?.toUpperCase()}`, <Badge s={t.status} />, new Date(t.createdAt).toLocaleString()])} /></Page>;
}
function Profile({ user }) {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { const file = e.target.image.files[0]; const image = file ? await uploadImage(file) : user.image;
      const r = await authClient.updateUser({ name: e.target.name.value, image }); if (r.error) throw new Error(r.error.message); toast.success("Profile updated");
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };
  return <Page title="Profile Settings"><form onSubmit={submit} className="grid max-w-md gap-3 rounded-xl bg-white p-6 shadow">
    <input name="name" defaultValue={user.name} required className="input" /><input value={user.email} disabled className="input opacity-60" /><input name="image" type="file" accept="image/*" />
    <button className="btn" disabled={busy}>Save</button></form></Page>;
}
export default {
  "vendor/": Ov("/api/orders/stats/vendor", "Vendor Overview"), "vendor/items": MyItems, "vendor/add": AddItem, "vendor/orders": VendorOrders, "vendor/subscription": Subscription, "vendor/profile": Profile,
  "customer/": Ov("/api/orders/stats/customer", "My Overview"), "customer/orders": MyOrders, "customer/profile": Profile,
  "admin/": Ov("/api/admin/stats", "Admin Overview"), "admin/users": AdminUsers, "admin/menu": AdminMenu, "admin/transactions": Transactions,
};
