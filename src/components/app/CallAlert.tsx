"use client";

import { Video } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { setState, useStore } from "@/lib/store";
import { Button, CloseButton } from "../ui";

const SNOOZE = 5 * 60 * 1000;

/** Follows the creator around the app before and during a call. Bookings shows the same thing in the page. */
export function CallAlert() {
  const path = usePathname();
  const router = useRouter();
  const { phase, alertDismissed, upcoming } = useStore();
  const call = upcoming.find((c) => c.date.label === "Today");
  if (!call || phase === "later" || alertDismissed === phase || path === "/bookings") return null;

  const live = phase === "live";
  const first = call.name.split(" ")[0];
  const dismiss = () => setState({ alertDismissed: phase });

  return (
    <div
      role="alert"
      className="rise fixed top-6 right-6 z-40 w-[360px] max-w-[calc(100vw-48px)] rounded-[16px] border border-line bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-panel text-[15px] font-semibold text-text">
          {call.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          {live ? (
            <p className="flex items-center gap-1.5 text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-[#be2828]">
              <span className="size-2 rounded-full bg-danger" /> LIVE NOW
            </p>
          ) : (
            <p className="text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-body">STARTS IN 10 MIN</p>
          )}
          <p className="mt-[3px] text-[15px] leading-5 font-semibold">
            {live ? `${first} is waiting — your call has started` : `Your call with ${first} is coming up`}
          </p>
          <p className="mt-[3px] text-[12px] leading-4 text-body">
            {call.name} · {call.kind} · {call.minutes} min
          </p>
        </div>
        <CloseButton onClick={dismiss} className="-mt-0.5 -mr-1" />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[13px]">
        <Button
          variant="light"
          className="h-[35px]"
          onClick={() => {
            dismiss();
            if (!live) setTimeout(() => setState({ alertDismissed: null }), SNOOZE);
          }}
        >
          {live ? "Dismiss" : "Remind me in 5 min"}
        </Button>
        <Button variant={live ? "danger" : "dark"} className="h-[35px]" onClick={() => router.push("/bookings")}>
          <Video size={14} strokeWidth={1.6} /> {live ? "Join now" : "Open lobby"}
        </Button>
      </div>
    </div>
  );
}
