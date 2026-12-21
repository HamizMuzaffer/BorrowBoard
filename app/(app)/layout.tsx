import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { LogoMark } from "@/components/Logo";
import { AppNav, AppNavLinks } from "@/components/AppNav";
import { UserMenu } from "@/components/auth/UserMenu";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { initials, requireUser } from "@/lib/auth";
import { getNotifications } from "@/lib/notifications";
import { supabaseEnv } from "@/lib/supabase/env";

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
          <Suspense fallback={<AppNavLinks />}>
            <AppNav />
          </Suspense>
          <Suspense fallback={<span className="nbell nbell-loading" aria-hidden="true" />}>
            <CurrentNotifications />
          </Suspense>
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

async function CurrentNotifications() {
  const user = await requireUser();
  const { day, items, unread, overdue } = await getNotifications(user.id);
  return <NotificationBell userId={user.id} day={day} items={items} unread={unread} overdue={overdue} realtime={supabaseEnv()} />;
}

async function CurrentUserMenu() {
  const user = await requireUser();
  return <UserMenu name={user.name} email={user.email} initials={initials(user.name)} />;
}
