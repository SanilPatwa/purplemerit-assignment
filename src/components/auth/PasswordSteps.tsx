"use client";

import { useState, type FormEvent } from "react";
import { getState, hash, setState } from "@/lib/store";
import { Button } from "../ui";
import { AuthCard, BackButton, EmailBar, ErrorText, PasswordField } from "./fields";

const isStrong = (v: string) => v.length >= 8 && /[a-z]/i.test(v) && /\d/.test(v) && /[^a-z0-9]/i.test(v);

export function EnterPassword({
  email,
  onBack,
  onForgot,
  onDone,
}: {
  email: string;
  onBack: () => void;
  onForgot: () => void;
  onDone: () => void;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if ((await hash(password)) === getState().accounts[email.trim().toLowerCase()]) onDone();
    else setError(true);
  }

  return (
    <AuthCard label="Enter your password">
      <BackButton onClick={onBack} />
      <EmailBar email={email} onEdit={onBack} />
      <form onSubmit={submit}>
        <h1 className="mt-6 text-[18px] leading-7 font-medium">Enter your password</h1>
        <p className="mt-1 mb-6 text-[16px] leading-6 text-body">Welcome back! Enter your password to continue.</p>
        <PasswordField
          autoFocus
          aria-label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          error={error}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
        />
        {error && <ErrorText className="mt-2">Incorrect password. Try again or reset it.</ErrorText>}
        <div className="mt-2 text-right">
          <button type="button" onClick={onForgot} className="text-[16px] leading-6 font-semibold text-ink">
            Forgot password?
          </button>
        </div>
        <Button type="submit" disabled={!password} className="mt-6 h-12 w-full !rounded-[8px] text-[16px]">
          Log In
        </Button>
      </form>
    </AuthCard>
  );
}

export function CreatePassword({ email, onBack, onDone }: { email: string; onBack: () => void; onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!isStrong(password)) return setError(true);
    const hashed = await hash(password);
    setState((s) => ({ accounts: { ...s.accounts, [email.trim().toLowerCase()]: hashed } }));
    onDone();
  }

  return (
    <AuthCard label="Create a password">
      <BackButton onClick={onBack} />
      <EmailBar email={email} onEdit={onBack} />
      <form onSubmit={submit}>
        <h1 className="mt-6 text-[18px] leading-7 font-medium">Create a password</h1>
        <p className="mt-1 mb-6 text-[16px] leading-6 text-body">You’re creating a new Creators.app account.</p>
        <PasswordField
          autoFocus
          aria-label="New password"
          autoComplete="new-password"
          placeholder="Create a password"
          value={password}
          error={error}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
        />
        {error ? (
          <ErrorText className="mt-3">Password must be 8+ characters and include a letter, a number, and a symbol.</ErrorText>
        ) : (
          <p className="mt-3 text-[12px] leading-4 text-body">Use 8+ characters with a mix of letters, numbers & symbols.</p>
        )}
        <Button type="submit" disabled={!password || error} className="mt-6 h-12 w-full !rounded-[8px] text-[16px]">
          Create Account
        </Button>
      </form>
    </AuthCard>
  );
}
