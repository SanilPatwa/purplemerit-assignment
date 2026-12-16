"use client";

import { ArrowLeft, Eye, TriangleAlert } from "lucide-react";
import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../ui";

export function AuthCard({ className, children, label }: { className?: string; children: ReactNode; label: string }) {
  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={cx(
        "rise m-auto w-full border border-line bg-white p-6 text-text shadow-[0_4px_12px_rgba(0,0,0,0.08)]",
        className ?? "max-w-[560px] rounded-[24px] sm:p-12",
      )}
    >
      {children}
    </section>
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" aria-label="Back" onClick={onClick} className="-m-1 block rounded p-1 hover:text-ink">
      <ArrowLeft size={16} strokeWidth={1.6} />
    </button>
  );
}

export function EmailBar({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="mt-6 flex h-14 items-center justify-between gap-3 rounded-[8px] bg-sand px-4 text-[16px] leading-6">
      <span className="truncate">{email}</span>
      <button type="button" onClick={onEdit} className="font-semibold text-ink">
        Edit
      </button>
    </div>
  );
}

export function ErrorText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p role="alert" className={cx("flex items-start gap-1.5 text-[12px] leading-4 text-error", className)}>
      <TriangleAlert size={14} strokeWidth={1.6} className="shrink-0 text-muted" />
      {children}
    </p>
  );
}

export function TextField({ error, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={error || undefined}
      className={cx(
        "h-14 w-full rounded-[8px] border bg-white px-4 text-[16px] outline-none placeholder:text-muted",
        error ? "border-error" : "border-line focus:border-ink",
        className,
      )}
    />
  );
}

export function PasswordField(props: InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative">
      <TextField {...props} type={shown ? "text" : "password"} className="pr-12" />
      <button
        type="button"
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        onClick={() => setShown(!shown)}
        className={cx("absolute top-1/2 right-3 -translate-y-1/2 rounded p-1", shown ? "text-ink" : "text-body")}
      >
        <Eye size={19} strokeWidth={1.6} />
      </button>
    </div>
  );
}
