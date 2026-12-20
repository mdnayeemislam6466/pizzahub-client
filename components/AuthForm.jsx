"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { signIn, signUp, uploadImage } from "@/lib/client";
export default function AuthForm({ mode }) {
  const up = mode === "up", router = useRouter(), [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); setBusy(true);
    try {
      let res;
      if (up) {
        if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(f.password)) throw new Error("Password: 6+ chars with upper and lower case");
        const file = e.target.image.files[0]; const image = file ? await uploadImage(file) : undefined;
        res = await signUp.email({ name: f.name, email: f.email, password: f.password, role: f.role, image });
      } else res = await signIn.email({ email: f.email, password: f.password });
      if (res.error) throw new Error(res.error.message);
      toast.success(up ? "Account created!" : "Welcome back!"); router.push("/dashboard"); router.refresh();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };
  return (
    <div className="mx-auto my-12 max-w-md rounded-xl bg-white p-8 shadow">
      <h1 className="h2">{up ? "Create account" : "Sign in"}</h1>
      <form onSubmit={submit} className="grid gap-3">
        {up && <input name="name" required placeholder="Full name" className="input" />}
        <input name="email" type="email" required placeholder="Email" className="input" />
        <input name="password" type="password" required placeholder="Password" className="input" />
        {up && <><select name="role" className="input"><option value="customer">Customer</option><option value="vendor">Vendor (Restaurant Owner)</option></select>
          <label className="text-sm">Profile image (optional)<input name="image" type="file" accept="image/*" className="mt-1 block" /></label></>}
        <button className="btn" disabled={busy}>{busy ? "Please wait…" : up ? "Sign Up" : "Sign In"}</button>
      </form>
      <button className="btn-alt mt-3 w-full" onClick={() => signIn.social({ provider: "google", callbackURL: "/dashboard" })}>Continue with Google</button>
      <p className="mt-4 text-sm">{up ? <>Have an account? <Link className="text-brand" href="/signin">Sign in</Link></> : <>New here? <Link className="text-brand" href="/signup">Sign up</Link></>}</p>
    </div>
  );
}
