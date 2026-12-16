"use client";

import { CalendarDays, ChevronLeft, ChevronRight, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { daysBetween, isOff, longDate, monthGrid, monthTitle, rangeLabel } from "@/lib/dates";
import { BOOKED_LATER, DEMO_MONTH, FIRST_BLOCKABLE, type OffRange } from "@/lib/store";
import { Button, CloseButton, Modal, cx } from "../ui";

export function OffDaysDialog({ off, onClose, onAdd }: { off: OffRange[]; onClose: () => void; onAdd: (r: OffRange) => void }) {
  const [shift, setShift] = useState(0); // months after the demo month
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [note, setNote] = useState("");

  const monthIndex = DEMO_MONTH.month + shift;
  const year = DEMO_MONTH.year + Math.floor(monthIndex / 12);
  const month = monthIndex % 12;
  const grid = monthGrid(year, month);
  const end = to ?? from;
  const clashes = from && end ? BOOKED_LATER.filter((b) => b.date >= from && b.date <= end) : [];
  const alreadyOff = off.filter((r) => grid.some((d) => d && d >= r.from && d <= r.to));

  function pick(date: string) {
    const extendsRange = from && !to && date > from && !off.some((r) => r.from > from && r.from <= date);
    if (extendsRange) return setTo(date);
    setFrom(date);
    setTo(null);
  }

  return (
    <Modal label="Add unavailable days" onClose={onClose} className="max-w-[560px] p-5 sm:p-7">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[20px] leading-[26px] font-semibold">Add unavailable days</h2>
          <p className="mt-1 text-[13px] leading-[17px] text-body">Pick the days you’re not available. No one can book you on these days.</p>
        </div>
        <CloseButton onClick={onClose} className="-mt-1 -mr-1" />
      </div>

      <div className="mt-[18px] rounded-[12px] border border-line p-4">
        <div className="flex h-[18px] items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            disabled={shift === 0}
            onClick={() => setShift(shift - 1)}
            className="rounded p-1.5 text-body disabled:text-zinc-300"
          >
            <ChevronLeft size={14} />
          </button>
          <p aria-live="polite" className="text-[14px] font-semibold">
            {monthTitle(year, month)}
          </p>
          <button type="button" aria-label="Next month" onClick={() => setShift(shift + 1)} className="rounded p-1.5 text-body">
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="mt-1.5 grid grid-cols-7 gap-y-1.5 text-center text-[13px]">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
            <span key={d} className="text-[11px] leading-6 font-medium text-muted">
              {d}
            </span>
          ))}
          {grid.map((date, i) => {
            if (!date) return <span key={i} />;
            const isEdge = date === from || date === end;
            const inside = Boolean(from && end && date > from && date < end);
            return (
              <button
                key={date}
                type="button"
                aria-label={longDate(date)}
                aria-pressed={isEdge || inside}
                disabled={date < FIRST_BLOCKABLE || isOff(date, off)}
                onClick={() => pick(date)}
                className={cx(
                  "h-9 font-medium disabled:cursor-not-allowed disabled:font-normal disabled:text-faint",
                  isEdge && "bg-ink text-white",
                  inside && "bg-[#dfdde6]",
                  !isEdge && !inside && "rounded-[8px] enabled:hover:bg-panel",
                  date === from && "rounded-l-[8px]",
                  date === end && "rounded-r-[8px]",
                )}
              >
                {Number(date.slice(8))}
              </button>
            );
          })}
        </div>
        {alreadyOff.map((r) => {
          const { month, days } = rangeLabel(r);
          return (
            <p key={r.from} className="mt-1.5 text-[11px] leading-[14px] text-muted">
              {month} {days} is already unavailable{r.note && ` (${r.note})`}
            </p>
          );
        })}
      </div>

      <p className="mt-[18px] flex min-h-[37px] items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3 text-[13px] font-semibold">
        <CalendarDays size={14} strokeWidth={1.6} />
        {from && end
          ? `${from === end ? longDate(from) : `${longDate(from)} – ${longDate(end)}`} · ${daysBetween(from, end)} ${from === end ? "day" : "days"} unavailable`
          : "Pick a first and last day"}
      </p>

      <label htmlFor="note" className="mt-[18px] block text-[12px] leading-4 font-semibold text-text">
        Note for yourself (optional)
      </label>
      <input
        id="note"
        value={note}
        maxLength={40}
        placeholder="e.g. Goa shoot"
        onChange={(e) => setNote(e.target.value)}
        className="mt-1.5 h-10 w-full rounded-[10px] border border-line px-3 text-[14px] outline-none placeholder:text-faint focus:border-ink"
      />

      {clashes.length > 0 && (
        <div role="status" className="mt-[18px] rounded-[12px] bg-warn-bg px-4 py-3.5 text-[13px] leading-[17px]">
          <p className="flex items-center gap-2 font-semibold text-warn">
            <TriangleAlert size={14} strokeWidth={1.6} />
            {clashes.length === 1 ? "1 booked call falls" : `${clashes.length} booked calls fall`} on these days
          </p>
          {clashes.map((c) => (
            <p key={c.name} className="mt-2.5">
              <span className="font-semibold">{c.name}</span> <span className="ml-1 text-[12px] text-body">{c.text}</span>
            </p>
          ))}
          <p className="mt-2.5 leading-[19px] text-warn">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick
            another time.
          </p>
        </div>
      )}

      <div className="mt-[18px] flex justify-end gap-2.5 text-[14px]">
        <Button variant="light" className="h-[42px] px-[18px]" onClick={onClose}>
          Cancel
        </Button>
        <Button
          className="h-[42px] px-[18px]"
          disabled={!from}
          onClick={() => from && end && onAdd({ from, to: end, note: note.trim() })}
        >
          Add unavailable days
        </Button>
      </div>
    </Modal>
  );
}
