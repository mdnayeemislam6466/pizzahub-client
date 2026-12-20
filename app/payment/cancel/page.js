import Link from "next/link";
export default function Cancel() { return <div className="py-24 text-center"><h1 className="h2">Payment cancelled</h1><p className="mb-6">No charge was made.</p><Link className="btn" href="/dashboard/subscription">Try again</Link></div>; }
