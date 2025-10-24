import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <Link key={p.id} href={`/${p.slug}`} className="rounded border p-4">
          <img src={p.imageUrl} alt={p.name} className="mb-3 h-40 w-full object-contain" />
          <div className="font-medium">{p.name}</div>
          <div className="text-sm text-gray-600">${(p.priceCents / 100).toFixed(2)}</div>
        </Link>
      ))}
    </div>
  );
}
