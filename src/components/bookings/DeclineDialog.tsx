"use client";

import { Wallet } from "lucide-react";
import { useState } from "react";
import { rupees, type Request } from "@/lib/store";
import { Button, Checkbox, CloseButton, Modal, cx } from "../ui";

const REASONS = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"];
const LIMIT = 300;

export function DeclineDialog({ request: r, onClose, onDecline }: { request: Request; onClose: () => void; onDecline: () => void }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = r.name.split(" ")[0];

  return (
    <Modal label={`Decline ${first}’s request`} onClose={onClose} className="max-w-[560px] p-5 sm:p-7">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[19px] leading-[25px] font-semibold">Decline {first}’s request?</h2>
          <p className="mt-[3px] text-[13px] leading-[17px] text-body">
            {r.day} · {r.shortTime} · {r.kind} · {r.minutes} min · {rupees(r.price)}
          </p>
        </div>
        <CloseButton onClick={onClose} className="-mt-1 -mr-1" />
      </div>

      <p id="reason" className="mt-[18px] text-[13px] leading-[17px] font-semibold text-text">
        Reason
      </p>
      <div role="radiogroup" aria-labelledby="reason" className="mt-2 flex flex-wrap gap-2">
        {REASONS.map((text) => (
          <button
            key={text}
            type="button"
            role="radio"
            aria-checked={reason === text}
            onClick={() => setReason(text)}
            className={cx(
              "h-[33px] rounded-full border px-3 text-[13px] font-medium",
              reason === text ? "border-ink bg-ink text-white" : "border-line text-text hover:bg-zinc-50",
            )}
          >
            {text}
          </button>
        ))}
      </div>

      <label htmlFor="message" className="mt-[18px] block text-[13px] leading-[17px] font-semibold text-text">
        Message for {first} <span className="font-normal text-muted">(optional)</span>
      </label>
      <p className="mt-1.5 text-[12px] leading-[17px] text-body">{first} will see this. A short note on why helps.</p>
      <div className="relative mt-1.5">
        <textarea
          id="message"
          autoFocus
          maxLength={LIMIT}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
          className="block h-[92px] w-full resize-none rounded-[10px] border-[1.5px] border-edge px-3.5 pt-3 pb-6 text-[14px] leading-[21px] outline-none placeholder:text-faint focus:border-ink"
        />
        <span className="absolute right-3.5 bottom-2.5 text-[11px] text-muted">
          {message.length} / {LIMIT}
        </span>
      </div>

      <div className="mt-[18px] flex gap-2.5">
        <Checkbox small checked={sendLink} onChange={setSendLink} label={`Send my booking link so ${first} can pick another time`} />
        <div>
          <p className="text-[14px] leading-[18px] font-medium">Send my booking link so {first} can pick another time</p>
          <p className="mt-0.5 text-[12px] leading-4 text-body">They’ll see your open times for the next 30 days.</p>
        </div>
      </div>

      <p className="mt-[18px] flex items-center gap-2 rounded-[10px] bg-panel px-3 py-2.5 text-[12px] leading-[17px] text-text">
        <Wallet size={14} strokeWidth={1.6} className="shrink-0" />
        {first} gets the {rupees(r.price)} back automatically. The slot opens up for others.
      </p>

      <div className="mt-[18px] flex justify-end gap-2.5 text-[14px]">
        <Button variant="light" className="h-[42px] px-[18px]" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" className="h-[42px] px-[18px]" onClick={onDecline}>
          Decline request
        </Button>
      </div>
    </Modal>
  );
}
