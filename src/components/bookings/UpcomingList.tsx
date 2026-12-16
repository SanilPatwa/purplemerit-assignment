"use client";

import { Clock, Ellipsis, Video } from "lucide-react";
import { useState } from "react";
import { rupees, type Call, type CallPhase } from "@/lib/store";
import { Button, cx } from "../ui";
import { KindIcon } from "./RequestCard";

export function UpcomingList({
  calls,
  phase,
  onDetails,
  onJoin,
  onCancelAll,
}: {
  calls: Call[];
  phase: CallPhase;
  onDetails: (c: Call) => void;
  onJoin: (c: Call) => void;
  onCancelAll: () => void;
}) {
  // As in the design, the "more" buttons reveal one action for the whole list.
  const [more, setMore] = useState(false);

  return (
    <>
      <ul className="mt-3 divide-y divide-line rounded-[14px] border border-line">
        {calls.map((c) => {
          const today = c.date.label === "Today";
          return (
            <li key={c.id} className="flex min-h-[86px] flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
              <div
                className={cx(
                  "flex size-[54px] shrink-0 flex-col items-center justify-center rounded-[10px]",
                  today ? "bg-ink text-white" : "bg-panel",
                )}
              >
                <span className={cx("text-[10px] leading-[13px] font-semibold tracking-[0.5px] uppercase", today ? "text-silver" : "text-body")}>{c.date.label}</span>
                <span className="mt-0.5 text-[18px] leading-[23px] font-semibold">{c.date.day}</span>
              </div>
              <span className="flex size-6 shrink-0 items-center justify-center self-start rounded-full bg-panel text-[12px] font-medium sm:mt-1.5">
                {c.name[0]}
              </span>
              <div className="-ml-2 min-w-[180px] flex-1">
                <p className="text-[14px] leading-[18px] font-semibold">{c.name}</p>
                <p className="flex items-center mt-1 gap-2 text-[13px] leading-[17px] text-body">
                  <KindIcon kind={c.kind} />
                  {c.time} · {c.kind} · {c.minutes} min · {rupees(c.price)}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-3.5 text-[13px]">
                {today ? (
                  <TodayActions phase={phase} onJoin={() => onJoin(c)} />
                ) : (
                  <Button variant="light" className="h-[35px]" onClick={() => onDetails(c)}>
                    Details
                  </Button>
                )}
                <button
                  type="button"
                  aria-label="More options for upcoming calls"
                  aria-expanded={more}
                  onClick={() => setMore(!more)}
                  className="rounded p-1.5 text-body hover:bg-panel"
                >
                  <Ellipsis size={16} strokeWidth={1.6} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {more && (
        <div className="rise mt-11 text-center">
          <Button variant="danger" className="h-12 px-5 text-[14px]" onClick={onCancelAll}>
            Cancel all upcoming calls
          </Button>
        </div>
      )}
    </>
  );
}

function TodayActions({ phase, onJoin }: { phase: CallPhase; onJoin: () => void }) {
  if (phase === "later") {
    return (
      <span className="flex items-center gap-1.5 px-2.5 text-[12px] font-medium text-text">
        <Clock size={12} strokeWidth={1.6} /> Starts in 2h 15m
      </span>
    );
  }
  const live = phase === "live";
  return (
    <>
      {live ? (
        <span className="flex items-center gap-1.5 rounded-full bg-[#fdecec] px-3 text-[12px] leading-[27px] font-medium text-danger">
          <span className="size-[5px] rounded-full bg-danger" /> Live
        </span>
      ) : (
        <span className="flex items-center gap-1.5 rounded-full bg-[#e6f7ee] px-2.5 text-[12px] leading-[27px] font-medium text-success">
          <Clock size={12} strokeWidth={1.6} /> Starts in 8 min
        </span>
      )}
      <Button variant={live ? "danger" : "dark"} className="h-[35px]" onClick={onJoin}>
        <Video size={14} strokeWidth={1.6} /> {live ? "Join now" : "Join"}
      </Button>
    </>
  );
}
