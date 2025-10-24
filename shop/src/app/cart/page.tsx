import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, type SessionData } from "@/lib/session";

async function getUserCart() {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
  if (!session.user) return null;
  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
  });
  return cart;
}

export default async function CartPage() {
  const cart = await getUserCart();
  const items = cart?.items ?? [];
  const subtotal = items.reduce((sum, i) => sum + i.quantity * i.product.priceCents, 0);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Your cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.id} className="flex items-center justify-between rounded border p-3">
              <div>
                <div className="font-medium">{i.product.name}</div>
                <div className="text-sm text-gray-600">
                  {i.quantity} × ${ (i.product.priceCents / 100).toFixed(2) }
                </div>
              </div>
              <form action="/api/cart/remove" method="post">
                <input type="hidden" name="cartItemId" value={i.id} />
                <button className="rounded border px-3 py-1" type="submit">Remove</button>
              </form>
            </div>
          ))}
          <div className="border-t pt-4 text-right text-lg font-semibold">
            Subtotal: ${ (subtotal / 100).toFixed(2) }
          </div>
          <form action="/api/checkout" method="post" className="text-right">
            <button className="rounded bg-black px-4 py-2 text-white" type="submit">Checkout</button>
          </form>
        </div>
      )}
    </div>
  );
}
