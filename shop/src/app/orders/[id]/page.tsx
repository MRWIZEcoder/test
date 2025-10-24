import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await prisma.order.findUnique({ where: { id }, include: { items: { include: { product: true } } } });
  if (!order) return notFound();
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Order confirmation</h1>
      <div className="space-y-2">
        {order.items.map((i) => (
          <div key={i.id} className="flex justify-between">
            <div>
              {i.product.name} × {i.quantity}
            </div>
            <div>${((i.quantity * i.unitPriceCents) / 100).toFixed(2)}</div>
          </div>
        ))}
        <div className="border-t pt-4 text-right text-lg font-semibold">
          Total: ${(order.totalCents / 100).toFixed(2)}
        </div>
      </div>
    </div>
  );
}
