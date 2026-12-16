"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getState, setState } from "@/lib/store";
import { Button, cx } from "../ui";
import { Landing } from "./Landing";
import { Otp } from "./Otp";
import { CreatePassword, EnterPassword } from "./PasswordSteps";
import { ProfileStep } from "./ProfileStep";
import { Welcome } from "./Welcome";
import { AuthCard, BackButton, EmailBar } from "./fields";

type Step = "landing" | "email" | "phone" | "login" | "create" | "otp" | "reset" | "sent" | "profile";

export function AuthFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("landing");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const account = email.trim().toLowerCase();

  function signedIn(id: string) {
    // The saved profile belongs to the last person signed in here, not to anyone new.
    const returning = getState().session === id || getState().lastUser === id;
    setState(returning ? { session: id } : { session: id, lastUser: id, profile: null });
    if (getState().profile) router.push("/bookings");
    else setStep("profile");
  }

  // The first screens sit on a lightly faded page; later ones on a blurred one.
  const light = step === "email" || step === "phone";
  const editEmail = () => setStep("email");

  return (
    <>
      <div inert={step !== "landing"} className={cx(step !== "landing" && "h-dvh overflow-hidden")}>
        <Landing onStart={editEmail} />
      </div>
      {step !== "landing" && (
        <div
          className={cx(
            "fixed inset-0 z-10 flex overflow-y-auto p-4",
            light ? "bg-white/80 backdrop-blur-[2px]" : "bg-white/50 backdrop-blur-[9px]",
          )}
        >
          {light && (
            <Welcome
              key={step}
              mode={step}
              value={step === "email" ? email : phone}
              onChange={step === "email" ? setEmail : setPhone}
              onSwitch={() => setStep(step === "email" ? "phone" : "email")}
              onClose={() => setStep("landing")}
              onNext={() => {
                if (step === "phone") setStep("otp");
                else setStep(getState().accounts[account] ? "login" : "create");
              }}
              onSocial={signedIn}
            />
          )}
          {step === "login" && (
            <EnterPassword email={email} onBack={editEmail} onForgot={() => setStep("reset")} onDone={() => signedIn(account)} />
          )}
          {step === "create" && <CreatePassword email={email} onBack={editEmail} onDone={() => signedIn(account)} />}
          {step === "otp" && <Otp phone={phone} onBack={() => setStep("phone")} onDone={() => signedIn(phone)} />}
          {step === "reset" && (
            <AuthCard label="Reset your password">
              <BackButton onClick={() => setStep("login")} />
              <EmailBar email={email} onEdit={editEmail} />
              <h1 className="mt-6 text-[18px] leading-7 font-medium">Reset your password</h1>
              <p className="mt-1 text-[16px] leading-6 text-body">We’ll send a reset link to the email above.</p>
              <Button className="mt-6 h-12 w-full !rounded-[8px] text-[16px]" onClick={() => setStep("sent")}>
                Send Reset Link
              </Button>
            </AuthCard>
          )}
          {step === "sent" && (
            <AuthCard label="Check your inbox">
              <BackButton onClick={() => setStep("reset")} />
              <EmailBar email={email} onEdit={editEmail} />
              <h1 className="mt-6 text-[18px] leading-7 font-medium">Check your inbox</h1>
              <p className="mt-1 text-[16px] leading-6 break-words text-body">We’ve sent a password reset link to {email}.</p>
              <Button className="mt-6 h-12 w-full !rounded-[8px] text-[16px]" onClick={() => setStep("login")}>
                Back to Log In
              </Button>
              {/* As in the design, resending goes back to the request screen. */}
              <p className="mt-6 text-[13px] leading-4 text-dim">
                Didn’t get it?{" "}
                <button type="button" onClick={() => setStep("reset")} className="hover:underline">
                  Resend link
                </button>
              </p>
            </AuthCard>
          )}
          {step === "profile" && <ProfileStep onDone={() => router.push("/website")} />}
        </div>
      )}
    </>
  );
}
