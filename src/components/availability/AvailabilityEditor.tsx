"use client";

import { ArrowLeft, ArrowUpRight, CalendarDays, CircleDollarSign, Globe, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { rangeLabel } from "@/lib/dates";
import { setNavGuard } from "@/lib/navGuard";
import { RECOMMENDED, setState, useStore, type State } from "@/lib/store";
import { Button, Modal, Select, Toast, cx, type ToastData } from "../ui";
import { OffDaysDialog } from "./OffDaysDialog";
import { PricingTab } from "./PricingTab";
import { WeeklyHours } from "./WeeklyHours";

type Draft = Pick<State, "hours" | "off" | "rules" | "prices" | "timezone">;
type Tab = "Availability" | "Pricing";
type Leaving = { to: "page"; href: string } | { to: "tab"; tab: Tab } | null;

const RULES = [
  { key: "gap", label: "Break between calls", options: ["No break", "5 min", "10 min", "15 min", "30 min"] },
  { key: "notice", label: "Notice before a booking", options: ["2 hours", "12 hours", "24 hours", "48 hours"] },
  { key: "window", label: "Book up to", options: ["14 days ahead", "30 days ahead", "60 days ahead", "90 days ahead"] },
] as const;

const ZONES = ["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (EST)"];

const toOptions = (values: readonly string[]) => values.map((value) => ({ value, label: value }));

export function AvailabilityEditor() {
  const router = useRouter();
  const store = useStore();
  const saved: Draft = {
    hours: store.hours,
    off: store.off,
    rules: store.rules,
    prices: store.prices,
    timezone: store.timezone,
  };
  const [edits, setEdits] = useState<Partial<Draft>>({});
  const draft = { ...saved, ...edits };
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const [tab, setTab] = useState<Tab>("Availability");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [addingOff, setAddingOff] = useState(false);
  const [leaving, setLeaving] = useState<Leaving>(null);

  const edit = (patch: Partial<Draft>) => setEdits((e) => ({ ...e, ...patch }));

  useEffect(() => {
    if (!dirty) return;
    setNavGuard((href) => {
      setLeaving({ to: "page", href });
      return true;
    });
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => {
      setNavGuard(null);
      window.removeEventListener("beforeunload", warn);
    };
  }, [dirty]);

  function commit() {
    setState({ ...edits, bookingsReady: true });
    setEdits({});
  }

  /** The page is `inert` while this runs, so an edit can't slip in and be lost. */
  function save() {
    setSaving(true);
    // Stands in for the request to a server.
    setTimeout(() => {
      commit();
      setSaving(false);
      setToast({ text: "Availability saved · Your booked calls stay as they are" });
    }, 900);
  }

  function go(next: NonNullable<Leaving>) {
    setLeaving(null);
    if (next.to === "page") router.push(next.href);
    else setTab(next.tab);
  }

  function tryTo(next: NonNullable<Leaving>) {
    if (dirty) setLeaving(next);
    else go(next);
  }

  const canSave = (dirty || !store.bookingsReady) && !saving;

  return (
    <div inert={saving} className="max-w-[1174px] px-4 pt-7 pb-32 lg:pr-[40px] lg:pl-[34px]">
      <button
        type="button"
        onClick={() => tryTo({ to: "page", href: "/bookings" })}
        className="flex items-center gap-1.5 text-[13px] leading-[17px] font-medium text-body hover:text-ink"
      >
        <ArrowLeft size={14} strokeWidth={1.6} /> Bookings
      </button>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-[31px] font-semibold">Availability & pricing</h1>
          <p className="mt-1.5 text-[14px] leading-[18px] text-body">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="flex gap-3">
          <Select
            label="Time zone"
            value={draft.timezone}
            options={toOptions(ZONES)}
            onChange={(timezone) => edit({ timezone })}
            icon={<Globe size={14} strokeWidth={1.6} />}
            className="h-10 rounded-[10px] border border-line px-3.5 text-text"
          />
          <Button className={cx("h-10 px-[18px] text-[14px]", saving && "!bg-[#35333f] !text-white")} disabled={!canSave} onClick={save}>
            {saving ? "Saving..." : "Save availability"}
          </Button>
        </div>
      </div>

      <div role="tablist" aria-label="Availability and pricing" className="mt-6 inline-flex gap-1 rounded-[12px] border border-line p-1 text-[14px]">
        {(["Availability", "Pricing"] as const).map((name) => {
          const Icon = name === "Availability" ? CalendarDays : CircleDollarSign;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              onClick={() => name !== tab && tryTo({ to: "tab", tab: name })}
              className={cx("flex h-9 items-center gap-2 rounded-[9px] px-[18px]", tab === name ? "bg-ink font-semibold text-white" : "font-medium text-body hover:text-ink")}
            >
              <Icon size={15} strokeWidth={1.6} /> {name}
            </button>
          );
        })}
      </div>

      {tab === "Pricing" ? (
        <PricingTab prices={draft.prices} onChange={(prices) => edit({ prices })} />
      ) : (
        <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,716fr)_minmax(0,360fr)]">
          <WeeklyHours hours={draft.hours} onChange={(hours) => edit({ hours })} />
          <div className="space-y-4">
            <Card title="Unavailable days" text="No one can book you on these days. If your AI agent is on, it still takes brand calls.">
              {draft.off.map((range) => {
                const label = rangeLabel(range);
                return (
                  <div key={range.from} className="mt-3 flex min-h-[55px] items-center gap-3 rounded-[10px] bg-panel px-3">
                    <p className="min-w-11 text-center">
                      <span className="block text-[10px] leading-[13px] font-semibold text-muted uppercase">{label.month}</span>
                      <span className="block text-[15px] leading-5 font-semibold">{label.days}</span>
                    </p>
                    <p className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] leading-[17px] font-semibold">{range.note || "Day off"}</span>
                      <span className="mt-0.5 block text-[12px] leading-4 text-body">Unavailable all day</span>
                    </p>
                    <button
                      type="button"
                      aria-label={`Remove ${label.month} ${label.days}`}
                      onClick={() => edit({ off: draft.off.filter((r) => r !== range) })}
                      className="rounded p-1 text-muted hover:text-ink"
                    >
                      <X size={14} strokeWidth={1.6} />
                    </button>
                  </div>
                );
              })}
              <Button variant="light" className="mt-3 h-[35px] w-full text-[13px]" onClick={() => setAddingOff(true)}>
                Add unavailable days
              </Button>
            </Card>

            <Card title="Booking rules" text="Recommended settings — most creators keep these.">
              <div className="mt-3.5 space-y-3.5">
                {RULES.map(({ key, label, options }) => (
                  <div key={key} className="flex items-center justify-between gap-2.5 text-[13px] font-medium text-text">
                    {label}
                    <Select
                      label={label}
                      value={draft.rules[key]}
                      options={toOptions(options)}
                      onChange={(v) => edit({ rules: { ...draft.rules, [key]: v } })}
                      className="h-[31px] !gap-1.5 rounded-[8px] bg-panel px-2.5 text-ink"
                    />
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => edit({ rules: RECOMMENDED })} className="mt-3.5 text-[12px] leading-4 font-semibold text-text">
                Reset to recommended
              </button>
            </Card>

            <Card
              title="Barter collaborations"
              text="Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count."
            >
              <p className="mt-2.5 flex gap-2.5 text-[13px] leading-5 font-medium">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-ink" />
                Available to you — under 10,000 Instagram followers
              </p>
              <p className="mt-2 text-[12px] leading-[17px] text-body">
                AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
              </p>
            </Card>
          </div>
        </div>
      )}

      <BookingLink onCopied={() => setToast({ text: "Booking link copied" })} />

      {addingOff && (
        <OffDaysDialog
          off={draft.off}
          onClose={() => setAddingOff(false)}
          onAdd={(range) => {
            edit({ off: [...draft.off, range].sort((a, b) => a.from.localeCompare(b.from)) });
            setAddingOff(false);
          }}
        />
      )}
      {leaving && (
        <UnsavedDialog
          leaving={leaving}
          tab={tab}
          onStay={() => setLeaving(null)}
          onDiscard={() => {
            setEdits({});
            go(leaving);
          }}
          onSave={() => {
            commit();
            if (leaving.to === "tab") setToast({ text: "Availability saved · Your booked calls stay as they are" });
            go(leaving);
          }}
        />
      )}
      {toast && <Toast toast={toast} onDone={() => setToast(null)} />}
    </div>
  );
}

function Card({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="rounded-[14px] border border-line p-5">
      <h2 className="text-[15px] leading-5 font-semibold">{title}</h2>
      <p className="mt-3 text-[12px] leading-4 text-body">{text}</p>
      {children}
    </section>
  );
}

function BookingLink({ onCopied }: { onCopied: () => void }) {
  const { profile } = useStore();
  const link = `creator.link/${profile?.username ?? "aisha"}`;
  return (
    <div className="fixed right-4 bottom-6 z-20 flex h-[53px] items-center gap-2.5 rounded-full border border-line bg-white pr-2 pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] lg:right-8">
      <Globe size={16} strokeWidth={1.5} />
      <p>
        <span className="block text-[11px] leading-[14px] font-medium text-body">Your booking page</span>
        <span className="block text-[13px] leading-[17px] font-semibold">{link}</span>
      </p>
      <Button
        variant="light"
        className="h-[35px] !rounded-full text-[13px]"
        onClick={() => navigator.clipboard.writeText(`https://${link}`).then(onCopied, () => {})}
      >
        Copy
      </Button>
      {/* The public booking page isn't in the design, so this opens the creator's site preview. */}
      <a
        href="/website"
        target="_blank"
        rel="noreferrer"
        className="flex h-[33px] items-center gap-2 rounded-full bg-ink px-3.5 text-[13px] font-semibold text-white hover:bg-black"
      >
        <ArrowUpRight size={14} strokeWidth={1.6} /> Open
      </a>
    </div>
  );
}

function UnsavedDialog({
  leaving,
  tab,
  onStay,
  onDiscard,
  onSave,
}: {
  leaving: NonNullable<Leaving>;
  tab: Tab;
  onStay: () => void;
  onDiscard: () => void;
  onSave: () => void;
}) {
  const switching = leaving.to === "tab";
  const what = tab === "Availability" ? "weekly hours" : "prices";
  return (
    <Modal label="Unsaved changes" onClose={onStay} className="max-w-[440px] p-6">
      <h2 className="text-[18px] leading-[23px] font-semibold">Save changes to {tab.toLowerCase()}?</h2>
      <p className="mt-3.5 text-[14px] leading-[21px] text-body">
        {switching
          ? `You changed your ${what}. Save them before you switch to ${leaving.tab}, or they’ll be lost.`
          : `You changed your ${what}. If you leave now, these changes won’t be saved.`}
      </p>
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-[14px]">
        <Button variant="light" className="h-[42px]" onClick={onDiscard}>
          Discard
        </Button>
        <Button className="h-[42px]" onClick={onSave}>
          {switching ? `Save ${tab.toLowerCase()}` : "Save and leave"}
        </Button>
      </div>
      <button type="button" onClick={onStay} className="mx-auto mt-3.5 block text-[13px] leading-[17px] font-semibold text-text">
        {switching ? `Stay on ${tab}` : "Keep editing"}
      </button>
    </Modal>
  );
}
