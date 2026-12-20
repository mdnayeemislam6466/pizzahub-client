"use client";
import { useParams } from "next/navigation";
import { useSession } from "@/lib/client";
import { NAV } from "../layout";
import V from "@/components/views";
export default function Page() {
  const { slug } = useParams(); const { data } = useSession(); const role = data.user.role;
  const key = slug?.[0] || "";
  const allowed = (NAV[role] || []).some(([s]) => s === key); // wrong-role URLs show nothing (server also enforces)
  const View = allowed && V[`${role}/${key}`];
  return View ? <View user={data.user} /> : <p className="py-16 text-center">Page not found or not allowed for your role.</p>;
}
