"use client";

import { Bell, CalendarDays, ChevronRight, Radio, Sparkles, TrendingUp, Wallet } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { getState, rupees, setState, useStore, type Call, type CallPhase, type Request } from "@/lib/store";
import { Button, Toast, type ToastData } from "../ui";
import { CancelAllDialog } from "./CancelAllDialog";
import { DeclineDialog } from "./DeclineDialog";
import { DetailsPanel } from "./DetailsPanel";
import { RequestCard } from "./RequestCard";
import { UpcomingList } from "./UpcomingList";

type Open = { kind: "request"; item: Request } | { kind: "call"; item: Call } | { kind: "decline"; item: Request } | { kind: "cancel" } | null;

const STATS = ["Total live streams", "Total video calls", "Total audio calls", "Total bookings"];
/** Brand requests and calls are counted here but have no list in the design. */
const BRAND_REQUESTS = 2;
const BRAND_CALLS = 2;

export function BookingsDashboard() {
  const { requests, upcoming, phase, justDeclined } = useStore();
  const [open, setOpen] = useState<Open>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const next = upcoming.find((c) => c.date.label === "Today");

  /** Applies a change and offers to put the lists back as they were. */
  function change(apply: () => void, text: string) {
    const { requests, upcoming, justDeclined } = getState();
    apply();
    setOpen(null);
    setToast({ text, undo: () => setState({ requests, upcoming, justDeclined }) });
  }

  function accept(r: Request) {
    const call: Call = { id: r.id, name: r.name, kind: r.kind, minutes: r.minutes, price: r.price, time: r.time, date: r.date };
    change(
      () =>
        setState((s) => ({
          requests: s.requests.filter((x) => x.id !== r.id),
          upcoming: [...s.upcoming, call].sort((a, b) => a.date.day - b.date.day),
        })),
      `Request accepted · ${r.name.split(" ")[0]} is booked for ${r.day}`,
    );
  }

  function decline(r: Request) {
    change(
      () => setState((s) => ({ requests: s.requests.filter((x) => x.id !== r.id), justDeclined: true })),
      `Request declined · ${r.name.split(" ")[0]} is refunded ${rupees(r.price)}`,
    );
  }

  const join = (c: Call) => setToast({ text: `Joining ${c.name.split(" ")[0]}’s call — the call screen isn’t part of this demo` });

  return (
    <div className="max-w-[1174px] px-4 pt-8 pb-28 lg:pr-[38px] lg:pl-[34px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-[31px] font-semibold">Bookings</h1>
          <p className="mt-1.5 text-[14px] leading-[18px] text-body">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <Link
          href="/bookings/availability"
          className="mt-1.5 flex h-[42px] items-center gap-2 rounded-[10px] border border-line px-[18px] text-[14px] font-semibold hover:bg-zinc-50"
        >
          <CalendarDays size={16} strokeWidth={1.6} /> Manage availability & Pricing
        </Link>
      </div>

      <ul className="mt-8 grid gap-4 border-b border-[#ededed] pb-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
        {STATS.map((label) => (
          <li key={label} className="rounded-[7px] border border-[#ededed] p-2.5 pb-6">
            <div className="rounded-[4px] bg-[#f5f5f5] p-1.5">
              <p className="flex items-center gap-[5px] text-[15px] leading-[21px] text-[#757575]">
                <span className="flex size-[19px] items-center justify-center rounded-[4px] bg-[#e5deeb] text-[#7140c4]">
                  <Radio size={14} />
                </span>
                {label}
              </p>
              <p className="mt-[3px] pl-6 text-[18px] leading-5 font-semibold text-black">1,000</p>
            </div>
            <p className="mt-5 flex items-center gap-1.5 text-[16px] leading-[22px] text-[#757575]">
              <TrendingUp size={17} className="text-[#16a34a]" />
              <span>
                <span className="font-medium text-[#16a34a]">+12</span> from last week
              </span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid items-start gap-6 xl:grid-cols-[minmax(0,736fr)_minmax(0,340fr)]">
        <div className="min-w-0">
          <div className="text-right">
            <Link href="/past-calls" className="inline-flex items-center gap-1 text-[14px] leading-[18px] font-medium text-text">
              Past calls <ChevronRight size={12} />
            </Link>
          </div>
          <SectionTitle count={requests.length} note="Unanswered requests expire after 48h, or 2h before the call">
            Needs your response
          </SectionTitle>
          <div className="mt-3 space-y-3">
            {requests.map((r) => (
              <RequestCard
                key={r.id}
                request={r}
                quoted={justDeclined}
                onDetails={() => setOpen({ kind: "request", item: r })}
                onAccept={() => accept(r)}
                onDecline={() => setOpen({ kind: "decline", item: r })}
              />
            ))}
            {!requests.length && <Empty>You’re all caught up. New requests will show up here.</Empty>}
          </div>

          <div>
            <SectionTitle count={upcoming.length}>Upcoming</SectionTitle>
          </div>
          {upcoming.length ? (
            <UpcomingList
              calls={upcoming}
              phase={phase}
              onDetails={(c) => setOpen({ kind: "call", item: c })}
              onJoin={join}
              onCancelAll={() => setOpen({ kind: "cancel" })}
            />
          ) : (
            <div className="mt-3">
              <Empty>No upcoming calls.</Empty>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          {justDeclined && <Summary fans={requests.length} calls={upcoming.length} next={next} />}
          {next && <NextCall call={next} phase={phase} onJoin={() => join(next)} />}
          <Link href="/ai-agent" className="flex min-h-[60px] items-center gap-3 rounded-[12px] border border-line px-4 py-3 text-[13px] leading-[17px] font-medium">
            <Sparkles size={16} strokeWidth={1.5} className="shrink-0" />
            <span className="flex-1">Your AI agent spoke with 2 brands — Zomato and Lenskart</span>
            <span className="flex items-center gap-1 font-semibold whitespace-nowrap">
              View all <ChevronRight size={12} className="text-muted" />
            </span>
          </Link>
        </aside>
      </div>

      {open?.kind === "request" && (
        <DetailsPanel
          request={open.item}
          onClose={() => setOpen(null)}
          onAccept={() => accept(open.item)}
          onDecline={() => setOpen({ kind: "decline", item: open.item })}
        />
      )}
      {open?.kind === "call" && <DetailsPanel call={open.item} onClose={() => setOpen(null)} />}
      {open?.kind === "decline" && <DeclineDialog request={open.item} onClose={() => setOpen(null)} onDecline={() => decline(open.item)} />}
      {open?.kind === "cancel" && (
        <CancelAllDialog
          count={upcoming.length}
          onClose={() => setOpen(null)}
          onConfirm={() => change(() => setState({ upcoming: [] }), "Upcoming calls cancelled · Everyone is refunded")}
        />
      )}
      {toast && <Toast toast={toast} onDone={() => setToast(null)} />}
    </div>
  );
}

function SectionTitle({ children, count, note }: { children: string; count: number; note?: string }) {
  return (
    <div className="mt-6 flex items-center justify-between gap-4">
      <h2 className="flex items-center gap-2 text-[11px] leading-[18px] font-semibold tracking-[0.6px] whitespace-nowrap text-body uppercase">
        {children}
        <span className="rounded-full bg-panel px-[7px] tracking-normal text-ink">{count}</span>
      </h2>
      {note && <p className="hidden text-[12px] leading-4 text-muted md:block">{note}</p>}
    </div>
  );
}

const Empty = ({ children }: { children: string }) => (
  <p className="rounded-[14px] border border-dashed border-line px-5 py-8 text-center text-[14px] text-muted">{children}</p>
);

const NEXT_CALL: Record<CallPhase, { tag: string; when: string; note: (first: string) => string }> = {
  later: { tag: "Next call", when: "in 2h 15m", note: () => "You can join 10 minutes before the call." },
  soon: { tag: "Next call", when: "in 8 min", note: (n) => `Check your camera and mic in the lobby before ${n} joins.` },
  live: { tag: "Live now", when: "Started 2 min ago", note: (n) => `${n} is waiting for you.` },
};

function NextCall({ call, phase, onJoin }: { call: Call; phase: CallPhase; onJoin: () => void }) {
  const { tag, when, note } = NEXT_CALL[phase];
  return (
    <section className="rounded-[14px] bg-ink p-5 text-white">
      <div className="flex items-center justify-between leading-[22px]">
        <span className="rounded-full bg-[#2e2d34] px-2.5 text-[11px] font-medium text-silver">{tag}</span>
        <span className="text-[12px] font-medium text-silver">{when}</span>
      </div>
      <div className="mt-3.5 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-[#2e2d34] text-[15px] font-semibold">{call.name[0]}</span>
        <div>
          <p className="text-[15px] leading-5 font-semibold">{call.name}</p>
          <p className="mt-[3px] text-[12px] leading-4 text-silver">
            Today · {call.time.split(" ")[0]} PM · {call.kind} · {call.minutes} min
          </p>
        </div>
      </div>
      {phase === "later" ? (
        <p className="mt-3.5 rounded-[10px] bg-[#2e2d34] text-center text-[13px] leading-[33px] font-semibold text-silver">Opens at 3:50 PM</p>
      ) : (
        <Button variant={phase === "live" ? "danger" : "light"} onClick={onJoin} className="mt-3.5 h-[33px] w-full text-[13px]">
          {phase === "live" ? "Join now" : "Join call"}
        </Button>
      )}
      <p className="mt-3.5 text-[11px] leading-[14px] text-muted">{note(call.name.split(" ")[0])}</p>
    </section>
  );
}

function Summary({ fans, calls, next }: { fans: number; calls: number; next?: Call }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <Tile icon={<Bell size={14} strokeWidth={1.6} />} label="Needs your response" value={pad(fans + BRAND_REQUESTS)}>
          {fans} from fans · {BRAND_REQUESTS} from brands
        </Tile>
        <Tile icon={<CalendarDays size={14} strokeWidth={1.6} />} label="Upcoming this week" value={pad(calls + BRAND_CALLS)}>
          {next ? `Next: Today, ${next.time.split(" ")[0]} PM` : "Nothing today"}
        </Tile>
      </div>
      <Tile icon={<Wallet size={14} strokeWidth={1.6} />} label="Earned from calls · Oct" value="₹24,300">
        +18% vs September
      </Tile>
    </>
  );
}

function Tile({ icon, label, value, children }: { icon: ReactNode; label: string; value: string; children: ReactNode }) {
  return (
    <div className="rounded-[12px] border border-line p-4">
      <p className="flex gap-2.5 text-[13px] leading-[17px] text-body">
        <span className="pt-0.5">{icon}</span>
        {label}
      </p>
      <p className="mt-2 text-[22px] leading-7 font-semibold">{value}</p>
      <p className="mt-1.5 text-[11px] leading-4 text-muted">{children}</p>
    </div>
  );
}
