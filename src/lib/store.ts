"use client";

import { useSyncExternalStore } from "react";
import type { Slot } from "./time";

/** The design is set on Monday 5 October 2026, so the demo is too. */
export const DEMO_MONTH = { year: 2026, month: 9 };
/** Earlier days can no longer be blocked out. */
export const FIRST_BLOCKABLE = "2026-10-12";
/** Later bookings, used to warn about clashes with days off. */
export const BOOKED_LATER = [
  { name: "Ananya Rao", date: "2026-10-21", text: "Wed, Oct 21 · 6:00 PM · Voice" },
  { name: "Mamaearth", date: "2026-10-22", text: "Thu, Oct 22 · 2:00 PM · Video" },
];

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export type Day = (typeof DAYS)[number];
export type Hours = Record<Day, { on: boolean; slots: Slot[] }>;

export type CallKind = "Video" | "Voice";
export type Request = {
  id: string;
  name: string;
  handle: string;
  kind: CallKind;
  minutes: number;
  price: number;
  history: string;
  fanSince: string;
  day: string;
  time: string;
  shortTime: string;
  respondIn: string;
  conflict?: string;
  preview: string;
  message: string;
  date: { label: string; day: number };
};
export type Call = {
  id: string;
  name: string;
  kind: CallKind;
  minutes: number;
  price: number;
  time: string;
  date: { label: string; day: number };
};
/** Dates are ISO strings, so they compare and sort as text. */
export type OffRange = { from: string; to: string; note: string };
export type Profile = { first: string; last: string; username: string; photo: string };
export type CallPhase = "later" | "soon" | "live";

export type State = {
  accounts: Record<string, string>; // email -> SHA-256 of password
  session: string | null;
  lastUser: string | null;
  profile: Profile | null;
  theme: { color: string; font: string };
  bookingsReady: boolean;
  hours: Hours;
  off: OffRange[];
  rules: { gap: string; notice: string; window: string };
  timezone: string;
  prices: { video30: number; video15: number; voice15: number };
  requests: Request[];
  upcoming: Call[];
  justDeclined: boolean;
  phase: CallPhase;
  alertDismissed: CallPhase | null;
};

const h = (n: number) => n * 60;
const slots = (...pairs: [number, number][]) => pairs.map(([a, b]) => ({ start: h(a), end: h(b) }));

export const RECOMMENDED = { gap: "15 min", notice: "24 hours", window: "30 days ahead" };

export const initialState: State = {
  // aanya@example.com / Creator@123
  accounts: { "aanya@example.com": "0788569258b0b495ed6c3223ad7a937d212e58e950ee22ec9c4acd63fea9ead9" },
  session: null,
  lastUser: null,
  profile: null,
  theme: { color: "Purple", font: "Geist" },
  bookingsReady: false,
  hours: {
    Monday: { on: true, slots: slots([10, 13], [15, 18]) },
    Tuesday: { on: true, slots: slots([10, 13], [14, 18]) },
    Wednesday: { on: true, slots: slots([10, 18]) },
    Thursday: { on: true, slots: slots([11, 13], [14, 18]) },
    Friday: { on: true, slots: slots([10, 16]) },
    Saturday: { on: true, slots: slots([11, 14]) },
    Sunday: { on: false, slots: [] },
  },
  off: [{ from: "2026-10-15", to: "2026-10-18", note: "Travelling" }],
  rules: RECOMMENDED,
  timezone: "Asia/Kolkata (IST)",
  prices: { video30: 1500, video15: 900, voice15: 800 },
  requests: [
    {
      id: "priya",
      name: "Priya Sharma",
      handle: "@priya.wellness",
      kind: "Video",
      minutes: 30,
      price: 1500,
      history: "First-time booking",
      fanSince: "Fan since Aug 2026",
      day: "Thu, Oct 8",
      time: "4:00 – 4:30 PM",
      shortTime: "4:00 PM",
      respondIn: "22h",
      conflict: "1 other request for this time · the first one you accept gets the slot",
      preview: "Excited to chat about my wellness routine — first time booking!",
      message:
        "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
      date: { label: "Thu", day: 8 },
    },
    {
      id: "rohan",
      name: "Rohan Mehta",
      handle: "@rohan.lifts",
      kind: "Voice",
      minutes: 15,
      price: 800,
      history: "Booked 2 calls before",
      fanSince: "Fan since Mar 2026",
      day: "Fri, Oct 9",
      time: "11:00 – 11:15 AM",
      shortTime: "11:00 AM",
      respondIn: "40h",
      preview: "Quick fitness Q&A, following up on your last reel.",
      message: "Quick fitness Q&A, following up on your last reel.",
      date: { label: "Fri", day: 9 },
    },
  ],
  upcoming: [
    { id: "kabir", name: "Kabir Singh", kind: "Video", minutes: 30, price: 1500, time: "4:00 – 4:30 PM", date: { label: "Today", day: 5 } },
    { id: "ananya", name: "Ananya Rao", kind: "Voice", minutes: 15, price: 800, time: "6:00 – 6:15 PM", date: { label: "Wed", day: 7 } },
    { id: "meera", name: "Meera Iyer", kind: "Video", minutes: 30, price: 1500, time: "12:00 – 12:30 PM", date: { label: "Sat", day: 10 } },
  ],
  justDeclined: false,
  phase: "later",
  alertDismissed: null,
};

const KEY = "creators-app-v1";
let state = initialState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) state = { ...initialState, ...JSON.parse(saved) };
  } catch {
    // Blocked or corrupt storage: carry on with the defaults.
  }
}

export function getState() {
  load();
  return state;
}

export function setState(patch: Partial<State> | ((s: State) => Partial<State>)) {
  load();
  state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the change still applies for this visit.
  }
  listeners.forEach((l) => l());
}

export function resetState() {
  setState(initialState);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function useStore() {
  return useSyncExternalStore(subscribe, getState, () => initialState);
}

export async function hash(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
