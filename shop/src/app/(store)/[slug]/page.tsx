import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return notFound();

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <img src={product.imageUrl} alt={product.name} className="h-80 w-full object-contain" />
      <div>
        <h1 className="mb-2 text-2xl font-semibold">{product.name}</h1>
        <div className="mb-4 text-xl">${(product.priceCents / 100).toFixed(2)}</div>
        <p className="mb-6 text-gray-700">{product.description}</p>
        <form action="/api/cart/add" method="post" className="flex items-center gap-2">
          <input type="hidden" name="productId" value={product.id} />
          <button className="rounded bg-black px-4 py-2 text-white" type="submit">
            Add to cart
          </button>
        </form>
      </div>
    </div>
  );
}
