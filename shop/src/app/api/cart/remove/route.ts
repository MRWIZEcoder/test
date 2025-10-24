import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function POST(request: Request) {
  const form = await request.formData();
  const cartItemId = String(form.get("cartItemId"));

  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
  if (!session.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  await prisma.cartItem.delete({ where: { id: cartItemId } });
  return NextResponse.redirect(new URL("/cart", request.url));
}
