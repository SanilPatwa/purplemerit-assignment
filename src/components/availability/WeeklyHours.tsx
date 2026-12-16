"use client";

import { Check, Plus, Shield, X } from "lucide-react";
import { useState } from "react";
import { DAYS, type Day, type Hours } from "@/lib/store";
import { STEP, formatSlot, formatTime, latestEnd, sortSlots, startIsFree, suggestSlot, type Slot } from "@/lib/time";
import { Checkbox, Select, cx } from "../ui";
import { CopyPopover } from "./CopyPopover";

/** `index` is the slot being changed, or null for a new one. */
type Editing = { day: Day; index: number | null; slot: Slot } | null;

export function WeeklyHours({ hours, onChange }: { hours: Hours; onChange: (h: Hours) => void }) {
  const [editing, setEditing] = useState<Editing>(null);
  const [copying, setCopying] = useState<Day | null>(null);

  const setDay = (day: Day, patch: Partial<Hours[Day]>) => onChange({ ...hours, [day]: { ...hours[day], ...patch } });

  function toggle(day: Day, on: boolean) {
    setEditing(null);
    const slots = hours[day].slots.length ? hours[day].slots : [{ start: 10 * 60, end: 18 * 60 }];
    setDay(day, { on, slots });
  }

  function startAdding(day: Day) {
    const slot = suggestSlot(hours[day].slots);
    if (slot) setEditing({ day, index: null, slot });
  }

  function confirm() {
    if (!editing) return;
    const others = hours[editing.day].slots.filter((_, i) => i !== editing.index);
    setDay(editing.day, { slots: sortSlots([...others, editing.slot]) });
    setEditing(null);
  }

  /** The cross throws away a new slot, or removes an existing one. */
  function remove() {
    if (editing && editing.index !== null) {
      const slots = hours[editing.day].slots.filter((_, i) => i !== editing.index);
      setDay(editing.day, { slots, on: slots.length > 0 });
    }
    setEditing(null);
  }

  return (
    <section className="rounded-[14px] border border-line p-5 sm:p-6">
      <h2 className="text-[16px] leading-[21px] font-semibold">Weekly hours</h2>
      <p className="mt-1 text-[13px] leading-[18px] text-body">
        Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI
        agent’s hours while it’s on.
      </p>
      <ul className="mt-[18px] divide-y divide-line">
        {DAYS.map((day) => {
          const { on, slots } = hours[day];
          const here = editing?.day === day ? editing : null;
          return (
            <li key={day} className="relative flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3 sm:flex-nowrap">
              <Checkbox checked={on} onChange={(v) => toggle(day, v)} label={`Available on ${day}`} />
              <span className={cx("flex-1 text-[14px] sm:w-[100px] sm:flex-none", on ? "font-semibold" : "text-muted")}>{day}</span>
              <div className="order-last min-w-0 basis-full sm:order-none sm:flex-1 sm:basis-0">
                {on ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {slots.map((slot, i) =>
                      here?.index === i ? null : (
                        <button
                          key={slot.start}
                          type="button"
                          aria-label={`Edit ${day} ${formatSlot(slot)}`}
                          onClick={() => setEditing({ day, index: i, slot })}
                          className="h-[33px] rounded-[8px] border border-edge px-3 text-[13px] font-medium whitespace-nowrap hover:border-zinc-400"
                        >
                          {formatSlot(slot)}
                        </button>
                      ),
                    )}
                    {!here && (
                      <button
                        type="button"
                        aria-label={`Add hours on ${day}`}
                        onClick={() => startAdding(day)}
                        className="flex size-[30px] items-center justify-center rounded-[8px] border border-line hover:border-zinc-400"
                      >
                        <Plus size={13} />
                      </button>
                    )}
                    {here && (
                      <SlotEditor
                        slot={here.slot}
                        others={slots.filter((_, i) => i !== here.index)}
                        isNew={here.index === null}
                        onChange={(slot) => setEditing({ ...here, slot })}
                        onConfirm={confirm}
                        onRemove={remove}
                      />
                    )}
                  </div>
                ) : (
                  <span className="block text-[13px] leading-[17px] text-muted">Unavailable</span>
                )}
              </div>
              <button
                type="button"
                aria-label={`Copy ${day}’s hours to other days`}
                aria-expanded={copying === day}
                disabled={!on}
                onClick={() => setCopying(copying === day ? null : day)}
                className={cx("text-[12px] font-medium disabled:cursor-not-allowed", copying === day ? "font-semibold" : "text-muted hover:text-ink")}
              >
                Copy
              </button>
              {copying === day && (
                <CopyPopover
                  key={day}
                  from={day}
                  hours={hours}
                  onClose={() => setCopying(null)}
                  onCopy={(days) => {
                    const next = { ...hours };
                    for (const d of days) next[d] = { on: true, slots: slots.map((s) => ({ ...s })) };
                    onChange(next);
                    setEditing(null);
                    setCopying(null);
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-[18px] flex gap-2.5 rounded-[10px] bg-panel px-3.5 py-3 text-[12px] leading-[18px] text-text">
        <Shield size={14} strokeWidth={1.6} className="mt-0.5 shrink-0" />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval,
        and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  );
}

const TIMES = Array.from({ length: 48 }, (_, i) => i * STEP);
const trigger = "h-[33px] rounded-[8px] border border-line bg-white px-2.5";

function SlotEditor({
  slot,
  others,
  isNew,
  onChange,
  onConfirm,
  onRemove,
}: {
  slot: Slot;
  others: Slot[];
  isNew: boolean;
  onChange: (s: Slot) => void;
  onConfirm: () => void;
  onRemove: () => void;
}) {
  const limit = latestEnd(slot.start, others);

  function setStart(start: number) {
    const max = latestEnd(start, others);
    onChange({ start, end: slot.end > start && slot.end <= max ? slot.end : Math.min(start + 120, max) });
  }

  return (
    <div className="flex basis-full items-center gap-1.5">
      <div className="flex items-center gap-1.5 rounded-[10px] bg-panel p-1">
        <Select
          label="Start time"
          align="left"
          value={slot.start}
          options={TIMES.filter((t) => latestEnd(t, others) > t || !startIsFree(t, others)).map((value) => {
            const free = startIsFree(value, others);
            return { value, label: formatTime(value), disabled: !free, hint: free ? undefined : "In use" };
          })}
          onChange={setStart}
          className={trigger}
          footer="Times already in your hours are greyed out."
        />
        <span className="text-muted">–</span>
        <Select
          label="End time"
          align="left"
          value={slot.end}
          options={TIMES.filter((t) => t > slot.start && t <= limit).map((value) => ({ value, label: formatTime(value) }))}
          onChange={(end) => onChange({ ...slot, end })}
          className={trigger}
        />
        <button type="button" aria-label="Save these hours" onClick={onConfirm} className="flex size-[29px] items-center justify-center rounded-[8px] bg-ink text-white">
          <Check size={14} />
        </button>
        <button
          type="button"
          aria-label={isNew ? "Cancel" : "Remove these hours"}
          onClick={onRemove}
          className="flex size-[29px] items-center justify-center rounded-[8px] text-muted hover:text-ink"
        >
          <X size={14} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
