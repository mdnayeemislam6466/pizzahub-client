import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";
export const authClient = createAuthClient({ plugins: [jwtClient(), inferAdditionalFields({ user: { role: { type: "string" }, isBlocked: { type: "boolean" }, businessName: { type: "string" }, subscriptionPlan: { type: "string" } } })] });
export const { useSession, signIn, signUp, signOut } = authClient;
const API = process.env.NEXT_PUBLIC_API_URL;
export async function api(path, opts = {}) {
  const { data } = await authClient.token();
  const res = await fetch(API + path, { ...opts, headers: { "Content-Type": "application/json", ...(data?.token && { Authorization: `Bearer ${data.token}` }) }, body: opts.body && JSON.stringify(opts.body) });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.message || "Request failed");
  return j;
}
export async function uploadImage(file) {
  const fd = new FormData(); fd.append("image", file);
  const r = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body: fd });
  const j = await r.json(); if (!j.success) throw new Error("Image upload failed");
  return j.data.url;
}
