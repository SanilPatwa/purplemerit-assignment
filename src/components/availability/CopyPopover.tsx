"use client";

import { useState } from "react";
import { DAYS, type Day, type Hours } from "@/lib/store";
import { formatSlot, sameSlots } from "@/lib/time";
import { Button, Checkbox, cx, useOutside } from "../ui";

const WEEKDAYS = DAYS.slice(0, 5);

export function CopyPopover({
  from,
  hours,
  onClose,
  onCopy,
}: {
  from: Day;
  hours: Hours;
  onClose: () => void;
  onCopy: (days: Day[]) => void;
}) {
  const source = hours[from].slots;
  const others = DAYS.filter((d) => d !== from);
  const same = others.filter((d) => hours[d].on && sameSlots(hours[d].slots, source));
  const different = others.filter((d) => !same.includes(d));

  // Start with the weekdays that differ; once those match, any other working day that differs.
  const [picked, setPicked] = useState<Day[]>(() => {
    const weekdays = different.filter((d) => WEEKDAYS.includes(d) && hours[d].on);
    return weekdays.length ? weekdays : different.filter((d) => hours[d].on);
  });
  const ref = useOutside<HTMLDivElement>(onClose);

  const short = same.map((d) => d.slice(0, 3));
  const list = short.length > 1 ? `${short.slice(0, -1).join(", ")} and ${short.at(-1)}` : short[0];

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Copy ${from}’s hours`}
      className="rise absolute top-full right-0 z-30 -mt-1 w-[280px] rounded-[12px] border border-line bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
    >
      <p className="text-[14px] leading-[18px] font-semibold">Copy {from}’s hours to</p>
      <p className="mt-2.5 text-[12px] leading-4 text-body">{source.map(formatSlot).join(", ")}</p>
      {same.length > 0 && (
        <p className="mt-2.5 rounded-[8px] bg-panel px-2.5 py-2 text-[12px] leading-4 text-body">
          {list} already {same.length > 1 ? "have" : "has"} these hours — nothing to copy there.
        </p>
      )}
      <ul className="mt-2">
        {others.map((day) => {
          const matches = same.includes(day);
          const checked = matches || picked.includes(day);
          return (
            <li key={day} className="flex h-9 items-center gap-2.5 text-[13px] font-medium text-text">
              <Checkbox
                small
                label={day}
                checked={checked}
                disabled={matches}
                onChange={(v) => setPicked(v ? [...picked, day] : picked.filter((d) => d !== day))}
              />
              <span className={cx(matches && "text-faint")}>{day}</span>
              <span className="ml-auto text-[11px] text-muted">{matches ? "Same hours" : !hours[day].on && "Turns it on"}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-1.5 text-[11px] leading-[14px] text-muted">Replaces the hours on the days you pick.</p>
      <div className="mt-2.5 flex justify-end gap-2 text-[13px]">
        <Button variant="light" className="h-[35px]" onClick={onClose}>
          Cancel
        </Button>
        <Button className="h-[35px]" disabled={!picked.length} onClick={() => onCopy(picked)}>
          {picked.length > 1 ? `Copy to ${picked.length} days` : picked.length ? `Copy to ${picked[0]}` : "Copy"}
        </Button>
      </div>
    </div>
  );
}
