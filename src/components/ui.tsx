"use client";

import { Check, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

const variants = {
  dark: "bg-ink text-white hover:bg-black",
  light: "border border-line bg-white text-ink hover:bg-zinc-50",
  danger: "bg-danger text-white hover:bg-[#c93a3c]",
  brand: "bg-brand text-white hover:bg-[#4a1ee6]",
  quiet: "bg-[#8b8a94] text-white hover:bg-[#7a7983]",
  dangerOutline: "border border-danger bg-white text-danger hover:bg-red-50",
};

export function Button({
  variant = "dark",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return (
    <button
      type="button"
      {...props}
      className={cx(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 font-semibold transition-colors",
        "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-faint",
        variants[variant],
        className,
      )}
    />
  );
}

/** Closes on Escape, traps Tab, and hands focus back when it unmounts. */
function useDialog(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const node = ref.current;
    if (node && !node.contains(document.activeElement)) node.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close.current();
      if (e.key !== "Tab" || !node) return;
      const items = node.querySelectorAll<HTMLElement>("button:not(:disabled),input,textarea,select,a[href]");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === node)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, []);
  return ref;
}

export function Modal({
  label,
  onClose,
  soft,
  className,
  children,
}: {
  label: string;
  onClose: () => void;
  /** Leaves the page behind undimmed. */
  soft?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useDialog(onClose);
  return (
    <div
      className={cx("fixed inset-0 z-50 flex overflow-y-auto p-4", !soft && "bg-ink/45")}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cx("rise m-auto w-full rounded-[18px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] outline-none", className)}
      >
        {children}
      </div>
    </div>
  );
}

export function SidePanel({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useDialog(onClose);
  return (
    <div
      className="fixed inset-0 z-50 bg-ink/22"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="slide-in absolute inset-y-0 right-0 flex w-full max-w-[500px] flex-col rounded-l-[16px] bg-white shadow-[-8px_0_32px_rgba(0,0,0,0.16)] outline-none"
      >
        {children}
      </div>
    </div>
  );
}

export function CloseButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" aria-label="Close" onClick={onClick} className={cx("rounded p-1 text-body hover:text-ink", className)}>
      <X size={16} strokeWidth={1.6} />
    </button>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
  disabled,
  small,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cx(
        "flex shrink-0 items-center justify-center rounded-[5px] border",
        small ? "size-[18px]" : "size-5",
        disabled ? "border-line bg-zinc-100 text-zinc-300" : checked ? "border-ink bg-ink text-white" : "border-edge bg-white",
      )}
    >
      {checked && <Check size={13} strokeWidth={2} />}
    </button>
  );
}

/** Runs `onOutside` for clicks outside the returned ref, and on Escape. */
export function useOutside<T extends HTMLElement>(onOutside: () => void) {
  const ref = useRef<T>(null);
  const fn = useRef(onOutside);
  useEffect(() => {
    fn.current = onOutside;
  });
  useEffect(() => {
    const down = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) fn.current();
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && fn.current();
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, []);
  return ref;
}

export type Option<T> = { value: T; label: string; disabled?: boolean; hint?: string };

export function Select<T extends string | number>({
  value,
  options,
  onChange,
  label,
  className,
  footer,
  icon,
  align = "right",
}: {
  value: T;
  options: Option<T>[];
  onChange: (v: T) => void;
  label: string;
  className?: string;
  footer?: string;
  icon?: ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useOutside<HTMLDivElement>(() => setOpen(false));
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || !list.current) return;
    const current = list.current.querySelector<HTMLElement>("[aria-selected=true]");
    if (current) list.current.scrollTop = current.offsetTop - 40;
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${options.find((o) => o.value === value)?.label ?? value}`}
        onClick={() => setOpen(!open)}
        className={cx("flex items-center gap-2 whitespace-nowrap text-[13px] font-medium", open && "ring-2 ring-ink", className)}
      >
        {icon}
        {options.find((o) => o.value === value)?.label ?? value}
        <ChevronDown size={12} className="text-faint" />
      </button>
      {open && (
        <div
          className={cx(
            "rise absolute top-full z-30 mt-2 min-w-[190px] rounded-xl border border-line bg-white p-1.5 shadow-xl",
            align === "left" ? "left-0" : "right-0",
          )}
        >
          <div ref={list} role="listbox" aria-label={label} className="relative max-h-[200px] overflow-y-auto">
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={o.value === value}
                disabled={o.disabled}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={cx(
                  "flex h-[33px] w-full items-center justify-between rounded-md px-2.5 text-left text-[13px] font-medium",
                  o.disabled ? "text-zinc-300" : "hover:bg-sand",
                  o.value === value && "bg-sand",
                )}
              >
                {o.label}
                {o.hint && <span className="text-[11px] font-normal">{o.hint}</span>}
                {o.value === value && <Check size={13} className="text-muted" />}
              </button>
            ))}
          </div>
          {footer && <p className="mt-1 border-t border-line px-1.5 pt-1.5 pb-0.5 text-[11px] leading-4 text-muted">{footer}</p>}
        </div>
      )}
    </div>
  );
}

export type ToastData = { text: string; undo?: () => void };

export function Toast({ toast, onDone }: { toast: ToastData; onDone: () => void }) {
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const t = setTimeout(() => done.current(), 6000);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div
      role="status"
      className="rise fixed bottom-8 left-1/2 z-40 flex h-[42px] max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-[10px] bg-success px-4 text-[13px] font-semibold whitespace-nowrap text-white shadow-lg"
    >
      <Check size={15} strokeWidth={1.8} />
      <span className="truncate">{toast.text}</span>
      {toast.undo && (
        <button
          type="button"
          className="font-semibold underline"
          onClick={() => {
            toast.undo?.();
            onDone();
          }}
        >
          Undo
        </button>
      )}
    </div>
  );
}
