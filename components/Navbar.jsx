"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/client";
export default function Navbar() {
  const { data } = useSession(); const user = data?.user; const router = useRouter();
  return (
    <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-extrabold text-brand">🍕 PizzaHub</Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/">Home</Link><Link href="/menu">Browse Menu</Link>
          {user ? (
            <details className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-2">
                <img src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=C8281E&color=fff`} className="h-8 w-8 rounded-full object-cover" alt="" />
                <span className="hidden sm:inline">{user.name}</span></summary>
              <div className="absolute right-0 mt-2 flex w-44 flex-col rounded-lg border bg-white p-2 shadow">
                <Link className="p-2 hover:bg-cream" href="/dashboard">Dashboard</Link>
                <Link className="p-2 hover:bg-cream" href="/dashboard/profile">Profile Settings</Link>
                <button className="p-2 text-left hover:bg-cream" onClick={async () => { await signOut(); router.push("/"); }}>Logout</button>
              </div></details>
          ) : (<><Link href="/signin">Sign In</Link><Link href="/signup" className="btn">Sign Up</Link></>)}
        </div>
      </nav>
    </header>
  );
}
