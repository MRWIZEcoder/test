import Link from "next/link";
import { ReactNode } from "react";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

async function getSessionUser() {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
  return session.user;
}

export default async function StoreLayout({ children }: { children: ReactNode }) {
  const user = await getSessionUser();
  return (
    <div>
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-lg font-semibold">MyShop</Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/cart">Cart</Link>
            {user ? (
              <form action="/api/auth/logout" method="post">
                <button className="rounded border px-3 py-1" type="submit">Logout</button>
              </form>
            ) : (
              <>
                <Link href="/login">Login</Link>
                <Link className="rounded bg-black px-3 py-1 text-white" href="/signup">Sign up</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
