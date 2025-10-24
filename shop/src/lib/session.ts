import { IronSession, getIronSession } from "iron-session";
import { cookies } from "next/headers";

export type SessionData = {
  user?: { id: string; email: string; name?: string | null };
};

export const sessionOptions = {
  password: process.env.NEXTAUTH_SECRET || "development-secret-please-change",
  cookieName: "shop_session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
  },
};

export async function getSession(): Promise<IronSession<SessionData>> {
  const cookieStore = await cookies();
  return getIronSession<SessionData>(cookieStore, sessionOptions);
}
