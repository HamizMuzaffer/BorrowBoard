"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { markNotificationsRead } from "@/app/actions/notifications";
import { notificationText, timeAgo, toastText, type NotificationKind, type NotificationView } from "@/lib/notify-text";

type Props = {
  userId: string;
  day: string;
  items: NotificationView[];
  /** Unread stored notifications plus overdue alerts. */
  unread: number;
  /** How many of `items` are overdue alerts (they stay until the item is returned). */
  overdue: number;
  /** Supabase project URL and publishable key, for the live connection. The key is public by design. */
  realtime: { url: string; key: string };
};

type Toast = { id: string; text: string; href: string | null };

const ICON: Record<NotificationKind, string> = {
  requested: "M12 5v14M5 12h14",
  approved: "m5 12 5 5 9-10",
  declined: "M6 6l12 12M18 6 6 18",
  returned: "M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
  cancelled: "M6 6l12 12M18 6 6 18",
  removed: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  overdue: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
};

/**
 * Bell in the top bar. Lists the latest notifications and, through Supabase
 * Realtime, hears new ones the moment the database writes them: it shows a toast
 * and refreshes the page so every list and status is current.
 */
export function NotificationBell({ userId, day, items, unread, overdue, realtime }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [allRead, setAllRead] = useState(false);
  const [pending, startTransition] = useTransition();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [now, setNow] = useState(0);

  // Fresh server data replaces the optimistic "read" marks.
  const [shown, setShown] = useState(items);
  if (shown !== items) {
    setShown(items);
    setReadIds(new Set());
    setAllRead(false);
  }

  // Live updates.
  useEffect(() => {
    const supabase = createBrowserClient(realtime.url, realtime.key);
    let poll: ReturnType<typeof setInterval> | undefined;
    let stopped = false;
    const channel = supabase.channel(`notifications:${userId}:${Math.random().toString(36).slice(2)}`);

    (async () => {
      // Realtime checks the reader's identity, so hand it the signed-in session first.
      const { data } = await supabase.auth.getSession();
      if (stopped) return;
      if (data.session) await supabase.realtime.setAuth(data.session.access_token);
      channel
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` },
          (payload) => {
            const row = payload.new as { id: string; kind: NotificationKind; item_name: string; item_id: string | null };
            const toast = { id: row.id, text: toastText(row.kind, row.item_name), href: row.item_id ? `/items/${row.item_id}` : null };
            setToasts((t) => [...t.filter((x) => x.id !== toast.id), toast].slice(-3));
            setTimeout(() => setToasts((t) => t.filter((x) => x.id !== toast.id)), 6000);
            router.refresh();
          },
        )
        .subscribe((status) => {
          // If the live connection can't be made, check for news every 30 seconds instead.
          if ((status === "CHANNEL_ERROR" || status === "TIMED_OUT") && !poll && !stopped) {
            poll = setInterval(() => router.refresh(), 30_000);
          }
          if (status === "SUBSCRIBED" && poll) {
            clearInterval(poll);
            poll = undefined;
          }
        });
    })();

    return () => {
      stopped = true;
      if (poll) clearInterval(poll);
      supabase.removeChannel(channel);
    };
  }, [userId, realtime.url, realtime.key, router]);

  // Close on outside click or Escape, like the account menu.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isUnread = (n: NotificationView) => n.unread && (n.kind === "overdue" || (!allRead && !readIds.has(n.id)));
  const count = allRead ? overdue : Math.max(overdue, unread - readIds.size);
  const storedUnread = items.some((n) => n.kind !== "overdue" && isUnread(n));

  function markOne(n: NotificationView) {
    setOpen(false);
    if (n.kind === "overdue" || !isUnread(n)) return;
    setReadIds((s) => new Set(s).add(n.id));
    startTransition(async () => {
      await markNotificationsRead(n.id);
    });
  }

  function markAll() {
    setAllRead(true);
    startTransition(async () => {
      await markNotificationsRead();
    });
  }

  return (
    <div className="nbell" ref={root}>
      <button
        ref={button}
        type="button"
        className="nbell-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={count ? `Notifications, ${count} unread` : "Notifications"}
        onClick={() => {
          setNow(Date.now());
          setOpen((v) => !v);
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {count > 0 && <span className="nbell-count">{count > 99 ? "99+" : count}</span>}
      </button>

      {open && (
        <div className="nbell-pop" id={panelId}>
          <div className="nbell-head">
            <b>Notifications</b>
            {storedUnread && (
              <button type="button" className="nbell-all" onClick={markAll} disabled={pending}>
                Mark all read
              </button>
            )}
          </div>
          {items.length === 0 ? (
            <p className="nbell-empty">Nothing yet. Requests, approvals and returns show up here.</p>
          ) : (
            <ul className="nbell-list">
              {items.map((n) => {
                const t = notificationText(n, day);
                const body = (
                  <>
                    <span className={`nbell-ic k-${n.kind}`} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d={ICON[n.kind]} />
                      </svg>
                    </span>
                    <span className="nbell-txt">
                      {t.before}
                      <b>{n.item_name}</b>
                      {t.after}
                      <small>{n.kind === "overdue" ? "Overdue" : now ? timeAgo(n.created_at, now) : ""}</small>
                    </span>
                    {isUnread(n) && <span className="nbell-dot" aria-label="unread" />}
                  </>
                );
                return (
                  <li key={n.id} className={isUnread(n) ? "unread" : undefined}>
                    {n.item_id ? (
                      <Link href={`/items/${n.item_id}`} onClick={() => markOne(n)}>
                        {body}
                      </Link>
                    ) : (
                      <button type="button" onClick={() => markOne(n)}>
                        {body}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      <div className="ntoasts" aria-live="polite">
        {toasts.map((t) =>
          t.href ? (
            <Link key={t.id} href={t.href} className="ntoast" onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))}>
              {t.text}
            </Link>
          ) : (
            <div key={t.id} className="ntoast">
              {t.text}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
