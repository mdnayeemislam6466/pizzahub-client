"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/client";
import { Loader } from "@/lib/hooks";
export const NAV = {
  vendor: [["", "Overview"], ["items", "My Menu Items"], ["add", "Add Menu Item"], ["orders", "Customer Orders"], ["subscription", "Subscription"], ["profile", "Profile Settings"]],
  customer: [["", "Overview"], ["orders", "My Orders"], ["profile", "Profile Settings"]],
  admin: [["", "Overview"], ["users", "Manage Users"], ["menu", "Manage Menu Items"], ["transactions", "Transactions"]],
};
export default function Layout({ children }) {
  const { data, isPending } = useSession(); const router = useRouter(), path = usePathname();
  useEffect(() => { if (!isPending && !data) router.replace("/signin"); }, [isPending, data, router]);
  if (isPending || !data) return <Loader />; // no redirect while session is still loading (reload-safe)
  const role = data.user.role;
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="flex gap-2 overflow-x-auto md:w-56 md:flex-col">
        {(NAV[role] || []).map(([s, l]) => { const href = "/dashboard" + (s ? "/" + s : ""); return <Link key={s} href={href} className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold ${path === href ? "bg-brand text-white" : "bg-white hover:bg-orange-100"}`}>{l}</Link>; })}
      </aside>
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
