/** Times are minutes after midnight. */
export type Slot = { start: number; end: number };

export const STEP = 30;

export function formatTime(minutes: number) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** "3:00 – 6:00 PM" when both ends share AM/PM, otherwise "10:00 AM – 1:00 PM". */
export function formatSlot({ start, end }: Slot) {
  const [from, fromHalf] = formatTime(start).split(" ");
  const [to, toHalf] = formatTime(end).split(" ");
  return fromHalf === toHalf ? `${from} – ${to} ${toHalf}` : `${from} ${fromHalf} – ${to} ${toHalf}`;
}

export function sortSlots(slots: Slot[]) {
  return [...slots].sort((a, b) => a.start - b.start);
}

export function sameSlots(a: Slot[], b: Slot[]) {
  return a.length === b.length && a.every((s, i) => s.start === b[i].start && s.end === b[i].end);
}

/** Can a new slot start here without sitting inside an existing one? */
export function startIsFree(time: number, slots: Slot[]) {
  return !slots.some((s) => time >= s.start && time <= s.end);
}

/** Latest time a slot starting at `start` can run to before hitting the next one. */
export function latestEnd(start: number, slots: Slot[]) {
  const next = sortSlots(slots).find((s) => s.start > start);
  return next ? next.start - STEP : 24 * 60 - STEP;
}

/** First free start for a new slot: an hour after the last one, else the first gap. */
export function suggestSlot(slots: Slot[]): Slot | null {
  const last = sortSlots(slots).at(-1);
  const preferred = last ? last.end + 60 : 10 * 60;
  const starts = [preferred, ...Array.from({ length: 48 }, (_, i) => i * STEP)];
  for (const start of starts) {
    if (start >= 24 * 60 || !startIsFree(start, slots)) continue;
    const end = Math.min(start + 120, latestEnd(start, slots));
    if (end > start) return { start, end };
  }
  return null;
}
