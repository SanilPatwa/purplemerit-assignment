"use client";

import { BookingsDashboard } from "@/components/bookings/BookingsDashboard";
import { BookingsIntro } from "@/components/bookings/BookingsIntro";
import { useStore } from "@/lib/store";

/** Creators see the intro until they save their availability for the first time. */
export default function BookingsPage() {
  return useStore().bookingsReady ? <BookingsDashboard /> : <BookingsIntro />;
}
