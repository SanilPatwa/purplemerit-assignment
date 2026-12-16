"use client";

import { useEffect, useRef, useState } from "react";
import { Button, cx } from "../ui";
import { AuthCard, BackButton, ErrorText } from "./fields";

/** The code shown in the design. A real build would send one by SMS. */
const DEMO_CODE = "482916";
const RESEND_AFTER = 30;

export function Otp({ phone, onBack, onDone }: { phone: string; onBack: () => void; onDone: () => void }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState(false);
  const [left, setLeft] = useState(RESEND_AFTER);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  /** Handles one typed digit, SMS autofill and a pasted code alike. */
  function fill(at: number, text: string) {
    const typed = text.replace(/\D/g, "").slice(0, 6 - at);
    const next = [...digits];
    if (!typed) next[at] = "";
    [...typed].forEach((d, i) => (next[at + i] = d));
    setDigits(next);
    setError(false);
    if (typed) boxes.current[Math.min(at + typed.length, 5)]?.focus();
  }

  return (
    <AuthCard label="Enter verification code">
      <BackButton onClick={onBack} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (digits.join("") === DEMO_CODE) onDone();
          else setError(true);
        }}
      >
        <h1 className="mt-6 text-[18px] leading-7 font-medium">Enter verification code</h1>
        <p className="mt-1 text-[16px] leading-6 text-body">We sent a 6-digit code to {phone}.</p>
        <div className="mt-6 flex justify-between gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                boxes.current[i] = el;
              }}
              autoFocus={i === 0}
              aria-label={`Digit ${i + 1}`}
              aria-invalid={error || undefined}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              value={d}
              onFocus={(e) => e.target.select()}
              onChange={(e) => fill(i, e.target.value)}
              onPaste={(e) => {
                e.preventDefault();
                fill(i, e.clipboardData.getData("text"));
              }}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !d && i > 0) boxes.current[i - 1]?.focus();
              }}
              className={cx(
                "h-14 w-full max-w-14 min-w-0 rounded-[8px] border-[1.5px] text-center font-inter text-[20px] font-medium outline-none",
                error ? "border-error text-error" : "border-line focus:border-ink",
              )}
            />
          ))}
        </div>
        {error && <ErrorText className="mt-6">That code didn’t match. Try again.</ErrorText>}
        <p className="mt-6 text-center text-[12px] leading-4 text-body">
          Didn’t get a code?{" "}
          {left > 0 ? (
            <span className="text-text">Resend in 00:{String(left).padStart(2, "0")}</span>
          ) : (
            <button type="button" onClick={() => setLeft(RESEND_AFTER)} className="font-semibold text-ink underline">
              Resend code
            </button>
          )}
        </p>
        <Button type="submit" disabled={digits.some((d) => !d)} className="mt-6 h-12 w-full !rounded-[8px] text-[16px]">
          Verify
        </Button>
      </form>
    </AuthCard>
  );
}
