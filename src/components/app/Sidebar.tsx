"use client";

import {
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Handshake,
  House,
  Images,
  Menu,
  MessageCircle,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { blockedByGuard } from "@/lib/navGuard";
import { resetState, setState, useStore, type CallPhase } from "@/lib/store";
import { cx, useOutside } from "../ui";

type Item = { label: string; href: string; icon: LucideIcon; badge?: number };

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Overview",
    items: [
      { label: "Home", href: "/dashboard", icon: House },
      { label: "Bookings", href: "/bookings", icon: CalendarDays },
      { label: "Messages", href: "/messages", icon: MessageCircle },
      { label: "Analytics", href: "/analytics", icon: ChartNoAxesColumn },
    ],
  },
  {
    title: "Main",
    items: [
      { label: "Brands & Work", href: "/brands", icon: Handshake, badge: 3 },
      { label: "DM Automation", href: "/automation", icon: Zap },
      { label: "Scheduling Posts", href: "/scheduling", icon: Images },
    ],
  },
  {
    title: "More",
    items: [
      { label: "Wallet & Earnings", href: "/wallet", icon: Wallet },
      { label: "Learn & Earn", href: "/learn", icon: BookOpen },
    ],
  },
];

const PHASES: { value: CallPhase; label: string }[] = [
  { value: "later", label: "Next call in 2h 15m" },
  { value: "soon", label: "Next call in 8 min" },
  { value: "live", label: "Call is live" },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { profile } = useStore();
  const guard = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (href !== path && blockedByGuard(href)) e.preventDefault();
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-panel px-4 lg:hidden">
        <Logo />
        <button type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded p-2">
          <Menu size={20} />
        </button>
      </header>
      {open && <div className="fixed inset-0 z-20 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}
      <aside
        className={cx(
          "fixed inset-y-0 left-0 z-30 h-dvh w-[266px] shrink-0 flex-col overflow-y-auto border-r border-hairline bg-panel px-5 py-6 text-text lg:sticky lg:top-0 lg:flex",
          open ? "flex" : "hidden",
        )}
      >
        <Logo />
        <p className="mt-6 text-[12px] leading-4 text-dim uppercase">Your website</p>
        <Link
          href="/website"
          onClick={guard("/website")}
          className="mt-3.5 flex h-14 shrink-0 items-center gap-3 rounded-[12px] border border-line bg-white px-3 font-manrope text-[13px] font-medium"
        >
          <Avatar text={profile ? profile.username.slice(0, 2) : "AK"} />
          <span className="min-w-0 flex-1 truncate">creators.app/{profile?.username ?? "aanya"}</span>
          <ChevronRight size={16} strokeWidth={1.6} />
        </Link>

        <nav aria-label="Main">
          {GROUPS.map((group) => (
            <div key={group.title} className="mt-5">
              <p className="px-2.5 pt-1 pb-1.5 text-[12px] leading-4 text-dim uppercase">{group.title}</p>
              <ul className="mt-0.5 space-y-0.5">
                {group.items.map(({ label, href, icon: Icon, badge }) => {
                  const active = path === href || path.startsWith(`${href}/`);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={guard(href)}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "flex items-center gap-2.5 rounded-[8px] px-2.5 text-[16px] leading-6",
                          active ? "h-11 border border-line bg-white" : "h-[42px] hover:bg-white/60",
                        )}
                      >
                        <Icon size={16} strokeWidth={1.6} />
                        {label}
                        {badge && (
                          <span className="ml-auto flex size-[18px] items-center justify-center rounded-full bg-danger text-[10px] text-white">
                            {badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <UserMenu />
      </aside>
    </>
  );
}

const Logo = () => (
  <div className="flex items-center gap-2 text-[16px] leading-6 font-semibold text-text">
    <span className="size-6 rounded-[6px] bg-ink" />
    Creators.app
  </div>
);

const Avatar = ({ text }: { text: string }) => (
  <span className="flex size-[31px] shrink-0 items-center justify-center rounded-full bg-[#2a2a2e] text-[11px] font-medium text-white uppercase">
    {text}
  </span>
);

/** Account card. Its menu also holds the demo controls, so the screens stay as designed. */
function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useOutside<HTMLDivElement>(() => setOpen(false));
  const router = useRouter();
  const { profile, session, phase } = useStore();
  const name = profile ? `${profile.first} ${profile.last}` : "Karina Dang";
  const row = "flex h-9 w-full items-center rounded-md px-2.5 text-left text-[13px] hover:bg-sand";

  return (
    <div ref={ref} className="relative mt-auto pt-6">
      {open && (
        <div className="rise absolute inset-x-0 bottom-full mb-2 rounded-xl border border-line bg-white p-1.5 shadow-xl">
          <p className="px-2.5 pt-1.5 pb-1 text-[11px] text-muted">Demo: next call</p>
          {PHASES.map((p) => (
            <button
              key={p.value}
              type="button"
              aria-pressed={phase === p.value}
              className={cx(row, phase === p.value && "bg-sand font-medium")}
              onClick={() => {
                setState({ phase: p.value, alertDismissed: null });
                setOpen(false);
              }}
            >
              {p.label}
            </button>
          ))}
          <hr className="my-1.5 border-line" />
          <button
            type="button"
            className={row}
            onClick={() => {
              resetState();
              router.push("/");
            }}
          >
            Reset demo data
          </button>
          <button
            type="button"
            className={row}
            onClick={() => {
              setState({ session: null });
              router.push("/");
            }}
          >
            Log out
          </button>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-[63px] w-full items-center gap-3 rounded-[12px] border border-line bg-white px-2.5 text-left font-manrope"
      >
        <Avatar text={name.split(" ").map((n) => n[0]).join("").slice(0, 2)} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] leading-6 font-semibold">{name}</span>
          <span className="block truncate text-[11px] leading-4 text-dim">
            {session?.includes("@") ? session : "karinadang.design@gmail.com"}
          </span>
        </span>
        <span>
          <ChevronUp size={16} strokeWidth={1.6} />
          <ChevronDown size={16} strokeWidth={1.6} />
        </span>
      </button>
    </div>
  );
}
