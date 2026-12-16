import { CalendarDays, Check, ChevronRight, Clock, Phone, Video } from "lucide-react";
import { rupees, type CallKind, type Request } from "@/lib/store";
import { Button } from "../ui";

export function KindIcon({ kind, size = 13 }: { kind: CallKind; size?: number }) {
  const Icon = kind === "Video" ? Video : Phone;
  return <Icon size={size} strokeWidth={1.6} className="shrink-0" />;
}

export const RespondBadge = ({ time }: { time: string }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-warn-bg px-2.5 text-[11px] leading-[22px] font-medium whitespace-nowrap text-warn">
    <Clock size={11} strokeWidth={1.6} /> Respond in {time}
  </span>
);

export function RequestCard({
  request: r,
  quoted,
  onDetails,
  onAccept,
  onDecline,
}: {
  request: Request;
  /** The design shows the fan's message on the card once a request has been declined. */
  quoted: boolean;
  onDetails: () => void;
  onAccept: () => void;
  onDecline: () => void;
}) {
  return (
    <article className="rounded-[14px] border border-line p-5">
      <div className="flex items-start gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-panel text-[12px] font-medium">{r.name[0]}</span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-[18px] text-[15px] leading-[22px] font-semibold">
            {r.name}
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-text">
              <KindIcon kind={r.kind} size={12} /> {r.kind} · {r.minutes} min
            </span>
          </p>
          <p className="mt-1 text-[13px] leading-[17px] text-body">
            {r.handle} · {r.history}
          </p>
        </div>
        <div className="text-right">
          <p className="mb-1.5 text-[15px] leading-5 font-semibold">{rupees(r.price)}</p>
          <RespondBadge time={r.respondIn} />
        </div>
      </div>
      <p className="mt-3.5 flex items-center gap-1.5 text-[13px] leading-[17px] font-medium text-text">
        <CalendarDays size={14} strokeWidth={1.6} /> {r.day} · {r.time}
      </p>
      {r.conflict && (
        <p className="mt-2 inline-flex items-start gap-1.5 rounded-[6px] bg-panel px-2 py-1 text-[11px] leading-[14px] font-medium text-text">
          <Clock size={12} strokeWidth={1.6} className="mt-px shrink-0" /> {r.conflict}
        </p>
      )}
      {quoted && <p className="mt-2 text-[13px] leading-[19px] text-body">“{r.preview}”</p>}
      <div className="mt-3.5 flex items-center gap-2.5 text-[13px]">
        <button type="button" onClick={onDetails} className="mr-auto flex items-center gap-1 font-medium text-text">
          View details <ChevronRight size={12} />
        </button>
        <Button variant="light" className="h-[35px]" onClick={onDecline}>
          Decline
        </Button>
        <Button className="h-[35px]" onClick={onAccept}>
          {quoted && <Check size={13} />} Accept
        </Button>
      </div>
    </article>
  );
}
