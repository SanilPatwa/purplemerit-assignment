"use client";

import { Skeleton } from "@/components/app/Skeleton";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const { profile } = useStore();
  return <Skeleton title={`Good afternoon, ${profile?.first ?? "Aanya"}`} text="Here’s what’s happening with your page today." />;
}
