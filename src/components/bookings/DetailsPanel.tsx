import { CalendarDays, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { rupees, type Call, type Request } from "@/lib/store";
import { Button, CloseButton, SidePanel } from "../ui";
import { KindIcon, RespondBadge } from "./RequestCard";

type Props =
  | { request: Request; call?: undefined; onClose: () => void; onAccept: () => void; onDecline: () => void }
  | { call: Call; request?: undefined; onClose: () => void };

export function DetailsPanel(props: Props) {
  const { request, call, onClose } = props;
  const item = request ?? call;
  const first = item.name.split(" ")[0];

  return (
    <SidePanel label={`${item.name} — call details`} onClose={onClose}>
      <div className="mx-7 flex items-start gap-3.5 border-b border-line pt-7 pb-5">
        <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-panel text-[20px] font-semibold text-text">
          {item.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[19px] leading-[25px] font-semibold">{item.name}</h2>
          {request ? (
            <>
              <p className="mt-1 text-[13px] leading-[17px] text-body">
                {request.handle} · {request.fanSince}
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-panel px-2.5 text-[11px] leading-[22px] font-medium text-text">{request.history}</span>
                <RespondBadge time={request.respondIn} />
              </div>
            </>
          ) : (
            <p className="mt-1 text-[13px] leading-[17px] text-body">Confirmed call</p>
          )}
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="flex-1 overflow-y-auto px-7 py-5">
        <dl className="space-y-3.5">
          <Row icon={<KindIcon kind={item.kind} size={15} />} label="Call">
            {item.kind} call · {item.minutes} min
          </Row>
          <Row
            icon={<CalendarDays size={15} strokeWidth={1.6} />}
            label="When"
            note={request?.conflict?.replace(" · ", " — ")}
          >
            {request ? request.day : `${item.date.label}, Oct ${item.date.day}`} · {item.time} IST
          </Row>
          <Row
            icon={<Wallet size={15} strokeWidth={1.6} />}
            label="Payment"
            note={request ? `Held safely until you accept. Refunded to ${first} automatically if you decline.` : undefined}
          >
            {rupees(item.price)} paid
          </Row>
        </dl>
        {request && (
          <div className="mt-5 rounded-[12px] bg-panel px-4 py-3.5">
            <p className="text-[12px] leading-4 font-semibold text-body">Message from {first}</p>
            <p className="mt-1.5 text-[14px] leading-[21px] text-text">“{request.message}”</p>
          </div>
        )}
      </div>

      {props.request && (
        <div className="mx-7 flex justify-end gap-2.5 border-t border-line pt-4 pb-7 text-[14px]">
          <Button variant="dangerOutline" className="h-[42px] px-[18px]" onClick={props.onDecline}>
            Decline
          </Button>
          <Button className="h-[42px] px-[18px]" onClick={props.onAccept}>
            Accept
          </Button>
        </div>
      )}
    </SidePanel>
  );
}

function Row({ icon, label, note, children }: { icon: ReactNode; label: string; note?: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-panel text-text">{icon}</span>
      <div>
        <dt className="text-[12px] leading-4 text-body">{label}</dt>
        <dd>
          <span className="mt-0.5 block text-[14px] leading-[18px] font-semibold">{children}</span>
          {note && <span className="mt-0.5 block text-[12px] leading-[17px] text-muted">{note}</span>}
        </dd>
      </div>
    </div>
  );
}
