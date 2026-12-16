import type { ReactNode } from "react";
import { CallAlert } from "@/components/app/CallAlert";
import { Sidebar } from "@/components/app/Sidebar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh lg:flex">
      <Sidebar />
      <main className="min-w-0 flex-1">{children}</main>
      <CallAlert />
    </div>
  );
}
