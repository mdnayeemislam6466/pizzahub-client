import Link from "next/link";
export default function Success() { return <div className="py-24 text-center"><h1 className="h2">Payment received 🎉</h1><p className="mb-6">Your Premium plan activates as soon as Stripe confirms the payment (usually seconds).</p><Link className="btn" href="/dashboard/subscription">View subscription</Link></div>; }
