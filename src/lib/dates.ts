import type { OffRange } from "./store";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const iso = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);

const parts = (date: string) => {
  const d = new Date(`${date}T00:00:00Z`);
  return { day: d.getUTCDate(), month: MONTHS[d.getUTCMonth()], weekday: WEEKDAYS[d.getUTCDay()] };
};

/** "Tue, Oct 20" */
export function longDate(date: string) {
  const { weekday, month, day } = parts(date);
  return `${weekday}, ${month} ${day}`;
}

/** Month and day label for a range: "Oct" + "15–18", or "Oct–Nov" + "30–2". */
export function rangeLabel({ from, to }: Pick<OffRange, "from" | "to">) {
  const a = parts(from);
  const b = parts(to);
  return {
    month: a.month === b.month ? a.month : `${a.month}–${b.month}`,
    days: from === to ? `${a.day}` : `${a.day}–${b.day}`,
  };
}

export const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000) + 1;

export const isOff = (date: string, off: OffRange[]) => off.some((r) => date >= r.from && date <= r.to);

/** Days of a month laid out from Monday, with nulls before the 1st. */
export function monthGrid(year: number, month: number) {
  const lead = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return [...Array<null>(lead).fill(null), ...Array.from({ length: count }, (_, i) => iso(year, month, i + 1))];
}

export const monthTitle = (year: number, month: number) =>
  new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
