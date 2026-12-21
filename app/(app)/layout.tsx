import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { LogoMark } from "@/components/Logo";
import { signOut } from "@/app/actions/auth";
import { initials, requireUser } from "@/lib/auth";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bb app">
      <header className="appbar">
        <div className="wrap appbar-in">
          <Link className="logo" href="/board" style={{ color: "#F5F3EC" }}>
            <LogoMark size={34} />
            <span className="logo-word">
              Borrow<b>Board</b>
            </span>
          </Link>
          <nav className="appnav" aria-label="App">
            <Link href="/board">The board</Link>
            <Link href="/my-stuff">My Stuff</Link>
          </nav>
          <Suspense fallback={<span className="user-chip is-loading" aria-hidden="true" />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>
      <main className="app-main">
        <div className="wrap">{children}</div>
      </main>
    </div>
  );
}

async function UserMenu() {
  const user = await requireUser();
  return (
    <div className="user-chip">
      <span className="avatar" style={{ background: "#3DDC97", color: "#0C2621" }}>
        {initials(user.name)}
      </span>
      <span className="user-name">
        <span className="user-label">Signed in as</span>
        {user.name}
      </span>
      <form action={signOut}>
        <button className="btn btn-sm btn-switch" type="submit">
          Switch user
        </button>
      </form>
    </div>
  );
}
