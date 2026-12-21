import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/Logo";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bb auth">
      <aside className="auth-side">
        <Link className="logo" href="/" style={{ color: "#F5F3EC" }}>
          <LogoMark />
          <span className="logo-word">
            Borrow<b>Board</b>
          </span>
        </Link>
        <div className="auth-pitch">
          <span className="kicker">The campus lending board</span>
          <p className="auth-quote">
            Lend it. Track it. <span>Get it back.</span>
          </p>
        </div>
        <span className="stamp auth-stamp" aria-hidden="true">
          Returned<small>ON TIME</small>
        </span>
      </aside>
      <main className="auth-main">{children}</main>
    </div>
  );
}
