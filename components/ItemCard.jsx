import Link from "next/link";
export default function ItemCard({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow">
      <img src={item.images?.[0]} alt={item.itemName} className="h-44 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs font-semibold text-brand-orange">{item.category}</span>
        <h3 className="font-bold">{item.itemName} {item.vendor?.premium && <span className="rounded bg-brand-orange px-1.5 py-0.5 text-[10px] text-white">Premium</span>}</h3>
        <p className="text-sm text-stone-500">📍 {item.location} · {item.vendor?.businessName || item.vendor?.name}</p>
        <div className="mt-auto flex items-center justify-between pt-3"><span className="text-lg font-extrabold text-brand">${item.price}</span><Link href={`/menu/${item._id}`} className="btn-alt">View Details</Link></div>
      </div>
    </div>
  );
}
