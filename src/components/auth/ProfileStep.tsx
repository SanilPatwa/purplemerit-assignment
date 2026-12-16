"use client";

import { Plus, UserRound } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { setState } from "@/lib/store";
import { Button, cx } from "../ui";
import { PhotoDialog } from "./PhotoDialog";
import { AuthCard, ErrorText, TextField } from "./fields";

const MAX_BYTES = 5 * 1024 * 1024;
/** Stand-in for a server-side username check. */
const TAKEN = ["maya", "kabir", "priya", "admin", "creator", "creators"];

const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9._]/g, "");

export function ProfileStep({ onDone }: { onDone: () => void }) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [taken, setTaken] = useState(false);
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const picker = useRef<HTMLInputElement>(null);

  const filled = Boolean(first.trim() && last.trim() && username);
  const surname = slug(last) || "official";
  const ideas = [`${username}.${surname}`, `${username}_${surname[0]}`, `its${username}`];

  function pick(chosen?: File) {
    if (!chosen) return;
    if (!["image/png", "image/jpeg"].includes(chosen.type)) {
      setPhotoError("Please use a PNG or JPG image.");
    } else if (chosen.size > MAX_BYTES) {
      setPhotoError("This file is too large. Please use a PNG or JPG under 5MB.");
    } else {
      setPhotoError("");
      setFile(chosen);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const nameTaken = TAKEN.includes(username);
    setTaken(nameTaken);
    if (!photo) setPhotoError("A profile photo is required");
    if (nameTaken || !photo) return;
    setState({ profile: { first: first.trim(), last: last.trim(), username, photo } });
    onDone();
  }

  return (
    <>
      <AuthCard label="Complete your profile" className="max-w-[440px] rounded-[16px] font-inter sm:px-10 sm:pt-12 sm:pb-12">
        <h1 className="text-center text-[28px] leading-[34px] font-bold">Complete your profile</h1>
        <p className="mt-6 text-center text-[14px] leading-[17px] text-body">This is how fans will see you.</p>

        <input
          ref={picker}
          type="file"
          accept="image/png,image/jpeg"
          aria-label="Profile photo"
          className="hidden"
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <div className="mt-6 flex flex-col items-center">
          {photo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- data URL made in the browser */}
              <img src={photo} alt="Your profile" className="size-[86px] rounded-full object-cover" />
              <button
                type="button"
                onClick={() => picker.current?.click()}
                className="mt-2.5 text-[13px] leading-4 font-medium text-body underline underline-offset-2"
              >
                Replace Photo
              </button>
            </>
          ) : (
            <button
              type="button"
              aria-label="Add a profile photo"
              onClick={() => picker.current?.click()}
              className={cx(
                "relative flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9] text-[#808080]",
                photoError && "ring-2 ring-error",
              )}
            >
              <UserRound size={42} strokeWidth={1.8} />
              <span className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-text text-white">
                <Plus size={11} strokeWidth={3} />
              </span>
            </button>
          )}
          {photoError && <ErrorText className="mt-6">{photoError}</ErrorText>}
        </div>

        <form onSubmit={submit} className="mt-6">
          <div className="grid grid-cols-2 gap-3">
            <Labelled label="First Name">
              <TextField autoComplete="given-name" placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} />
            </Labelled>
            <Labelled label="Last Name">
              <TextField autoComplete="family-name" placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} />
            </Labelled>
          </div>
          <div className="mt-6">
            <Labelled label="Username">
              <TextField
                autoComplete="username"
                placeholder="Choose a username"
                value={username}
                error={taken}
                onChange={(e) => {
                  setUsername(slug(e.target.value));
                  setTaken(false);
                }}
              />
            </Labelled>
          </div>
          {taken && (
            <>
              <ErrorText className="mt-1.5">This username is already taken.</ErrorText>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] leading-[15px] text-[#73737a]">
                Try:
                {ideas.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => {
                      setUsername(idea);
                      setTaken(false);
                    }}
                    className="rounded-full bg-[#f2f2f5] px-2.5 py-1 text-ink hover:bg-zinc-200"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </>
          )}
          <p className="mt-6 truncate text-center text-[12px] leading-[15px] text-dim">creators.app/{username || "username"}</p>
          <Button
            type="submit"
            variant={photo ? "brand" : photoError ? "quiet" : "dark"}
            disabled={!filled}
            className="mt-6 h-12 w-full !rounded-[8px] text-[16px] !font-medium"
          >
            Continue
          </Button>
        </form>
      </AuthCard>
      {file && (
        <PhotoDialog
          file={file}
          onCancel={() => setFile(null)}
          onSave={(result) => {
            setPhoto(result);
            setPhotoError("");
            setFile(null);
          }}
        />
      )}
    </>
  );
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block min-w-0 text-[13px] leading-4 font-medium text-body">
      <span className="mb-1.5 block">{label}</span>
      <span className="font-normal text-text">{children}</span>
    </label>
  );
}
