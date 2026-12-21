import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { LogoMark } from "@/components/Logo";
import { UserMenu } from "@/components/auth/UserMenu";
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
          <Suspense fallback={<span className="umenu-loading" aria-hidden="true" />}>
            <CurrentUserMenu />
          </Suspense>
        </div>
      </header>
      <main className="app-main">
        <div className="wrap">{children}</div>
      </main>
    </div>
  );
}

async function CurrentUserMenu() {
  const user = await requireUser();
  return <UserMenu name={user.name} email={user.email} initials={initials(user.name)} />;
}
