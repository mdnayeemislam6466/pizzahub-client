import Link from "next/link";
export default function NotFound() { return <div className="py-24 text-center"><h1 className="text-6xl font-extrabold text-brand">404</h1><p className="my-4">This slice doesn't exist.</p><Link href="/" className="btn">Back home</Link></div>; }
