import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
  if (!session.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  const userId = session.user.id;

  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: { items: { include: { product: true } } },
  });
  if (!cart || cart.items.length === 0) {
    return NextResponse.redirect(new URL("/cart", request.url));
  }
  const total = cart.items.reduce((sum, i) => sum + i.quantity * i.product.priceCents, 0);

  const order = await prisma.order.create({
    data: {
      userId,
      status: "paid",
      totalCents: total,
      items: {
        create: cart.items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          unitPriceCents: i.product.priceCents,
        })),
      },
    },
  });

  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

  return NextResponse.redirect(new URL(`/orders/${order.id}`, request.url));
}
