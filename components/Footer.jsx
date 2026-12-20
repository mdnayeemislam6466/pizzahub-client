import Link from "next/link";
export default function Footer() {
  return (
    <footer className="mt-16 bg-stone-900 py-10 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3">
        <div><h3 className="text-xl font-bold text-white">🍕 PizzaHub</h3><p className="mt-2 text-sm">Hot & fresh pizza from local shops, delivered to your door.</p></div>
        <div className="text-sm"><h4 className="mb-2 font-semibold text-white">Links</h4><Link href="/">Home</Link><br /><Link href="/menu">Browse Menu</Link><br /><Link href="/signup">Join us</Link></div>
        <div className="text-sm"><h4 className="mb-2 font-semibold text-white">Contact</h4>hello@pizzahub.example<br />+880 1700 000000<br />
          <a href="https://x.com" className="mt-2 inline-block font-bold">𝕏</a> · <a href="https://facebook.com">Facebook</a> · <a href="https://instagram.com">Instagram</a></div>
      </div>
      <p className="mt-8 text-center text-xs">© {new Date().getFullYear()} PizzaHub. All rights reserved.</p>
    </footer>
  );
}
