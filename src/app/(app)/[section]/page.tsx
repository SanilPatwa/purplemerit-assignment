import { notFound } from "next/navigation";
import { Skeleton } from "@/components/app/Skeleton";

/** Areas the design links to but doesn't show. */
const SECTIONS: Record<string, string> = {
  messages: "Messages",
  analytics: "Analytics",
  brands: "Brands & Work",
  automation: "DM Automation",
  scheduling: "Scheduling Posts",
  wallet: "Wallet & Earnings",
  learn: "Learn & Earn",
  "past-calls": "Past calls",
  "ai-agent": "AI agent conversations",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const title = SECTIONS[(await params).section];
  if (!title) notFound();
  return <Skeleton title={title} text="This area isn’t part of the assignment designs." />;
}
