"use client";

import { Mail, Smartphone } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Button, cx } from "../ui";
import { AuthCard, ErrorText, TextField } from "./fields";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isPhone = (v: string) => /^\+?\d{10,13}$/.test(v.replace(/[\s-]/g, ""));

export function Welcome({
  mode,
  value,
  onChange,
  onSwitch,
  onNext,
  onClose,
  onSocial,
}: {
  mode: "email" | "phone";
  value: string;
  onChange: (v: string) => void;
  onSwitch: () => void;
  onNext: () => void;
  onClose: () => void;
  onSocial: (provider: string) => void;
}) {
  const [error, setError] = useState(false);
  const byEmail = mode === "email";

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (byEmail ? isEmail(value) : isPhone(value)) onNext();
    else setError(true);
  }

  return (
    <AuthCard
      label="Welcome to Creators.app"
      className={cx("max-w-[560px] rounded-[24px]", byEmail ? "sm:p-12" : "sm:px-12 sm:pt-12 sm:pb-8")}
    >
      <div className="checker mx-auto size-[72px] rounded-full" />
      <h1 className="mt-6 text-center text-[20px] leading-7 font-semibold">Welcome to Creators.app</h1>
      <p className="mt-1 text-center text-[16px] leading-6 text-body">Please sign in or sign up below.</p>
      <form onSubmit={submit} noValidate className="mt-6">
        <div className="flex items-center justify-between text-[16px] leading-6">
          <label htmlFor="identity" className="font-semibold">
            {byEmail ? "Email" : "Mobile number"}
          </label>
          <button type="button" onClick={onSwitch} className="flex items-center gap-1.5 font-semibold text-body hover:text-ink">
            {byEmail ? <Smartphone size={16} strokeWidth={1.6} /> : <Mail size={16} strokeWidth={1.6} />}
            {byEmail ? "Use Mobile Number" : "Use Email"}
          </button>
        </div>
        <div className="mt-6">
          <TextField
            id="identity"
            autoFocus
            type={byEmail ? "email" : "tel"}
            autoComplete={byEmail ? "email" : "tel"}
            placeholder={byEmail ? "you@email.com" : "+91 00000 00000"}
            value={value}
            error={error}
            onChange={(e) => {
              onChange(e.target.value);
              setError(false);
            }}
          />
        </div>
        {error && (
          <ErrorText className="mt-6">
            {byEmail ? "Please enter a valid email address." : "Please enter a valid mobile number."}
          </ErrorText>
        )}
        <Button type="submit" disabled={!value.trim()} className="mt-6 h-12 w-full !rounded-[8px] text-[16px]">
          {byEmail ? "Continue with Email" : "Send Code"}
        </Button>
      </form>
      {byEmail && (
        <div className="-mx-6 mt-8 space-y-3 border-t border-hairline px-6 pt-8 sm:-mx-12 sm:px-12">
          <SocialButton onClick={() => onSocial("google")} icon={<GoogleIcon />}>
            Sign in with Google
          </SocialButton>
          <SocialButton onClick={() => onSocial("apple")} icon={<AppleIcon />}>
            Sign in with Apple
          </SocialButton>
        </div>
      )}
    </AuthCard>
  );
}

function SocialButton({ icon, children, onClick }: { icon: ReactNode; children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-[42px] w-full items-center justify-center gap-2.5 rounded-[12px] border border-line bg-[#fafaf8] text-[16px] font-semibold hover:bg-sand"
    >
      {icon}
      {children}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-2 3.3-4.8 3.3-8.1Z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.6l-3.6-2.8a6.6 6.6 0 0 1-9.9-3.5H2.2V17A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.8 14.100a6.6 6.6 0 0 1 0-4.200V7H2.200a11 11 0 0 0 0 10l3.6-2.900Z" />
      <path fill="#EA4335" d="M12 5.400c1.6 0 3 .6 4.2 1.600l3.2-3.100A11 11 0 0 0 2.2 7l3.6 2.900C6.7 7.3 9.1 5.4 12 5.400Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 384 512" fill="#000" aria-hidden>
      <path d="M319 269c0-37 16-64 50-84-19-27-47-42-85-45-36-3-75 21-89 21-15 0-50-20-77-20C62 142 4 186 4 275c0 26 5 53 14 81 13 37 59 127 107 126 25-1 43-18 75-18 32 0 48 18 76 18 49-1 91-83 103-120-65-31-60-91-60-93ZM262 104c27-32 25-62 24-72-24 1-52 16-68 35-17 20-28 44-25 71 26 2 50-11 69-34Z" />
    </svg>
  );
}
