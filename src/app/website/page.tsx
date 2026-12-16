"use client";

import { CreditCard, Image as ImageIcon, Link2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { WebsitePreview } from "@/components/WebsitePreview";
import { cx } from "@/components/ui";
import { setState, useStore } from "@/lib/store";

const COLORS = [
  { name: "Purple", value: "#592eff" },
  { name: "Charcoal", value: "#000000" },
  { name: "Orange", value: "#ff5200" },
  { name: "Red", value: "#e8281f" },
];
const FONTS = [
  { name: "Geist", value: "var(--font-geist)" },
  { name: "Figtree", value: "var(--font-figtree)" },
  { name: "DM Sans", value: "var(--font-dm-sans)" },
  { name: "Urbanist", value: "var(--font-urbanist)" },
];
const PERKS = [
  { icon: ImageIcon, text: "Post exclusive content for your subscribers" },
  { icon: CreditCard, text: "Sell memberships & one-off unlocks" },
  { icon: Link2, text: "Replace every other bio link with this one" },
];

export default function WebsitePage() {
  const router = useRouter();
  const { theme, profile } = useStore();
  const color = (COLORS.find((c) => c.name === theme.color) ?? COLORS[0]).value;
  const font = (FONTS.find((f) => f.name === theme.font) ?? FONTS[0]).value;

  return (
    <main className="mx-auto max-w-[1440px] px-4 pt-10 pb-16 font-inter text-text lg:px-12 lg:pb-[130px]">
      <h1 className="text-center text-[28px] leading-[34px] font-bold">Here’s your website</h1>
      <p className="mt-1.5 text-center text-[15px] leading-5 text-body">
        Preview and customize the look — you can always change this later.
      </p>
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,800fr)_minmax(0,512fr)]">
        <WebsitePreview color={color} font={font} profile={profile} />
        <div className="flex flex-col gap-[13px]">
          <section className="flex-1 rounded-[16px] border border-line p-7 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
            <h2 className="text-[20px] leading-6 font-bold">Make it yours</h2>
            <p className="mt-6 text-[13px] leading-4 text-body">Pick a look for your site. You can change this anytime.</p>
            <h3 id="color" className="mt-6 text-[13px] leading-4 font-medium text-body">
              Color
            </h3>
            <div role="radiogroup" aria-labelledby="color" className="mt-6 flex gap-4">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  role="radio"
                  aria-checked={theme.color === c.name}
                  onClick={() => setState({ theme: { ...theme, color: c.name } })}
                  className="w-12 text-center text-[11px] leading-[13px] text-dim"
                >
                  <span
                    className={cx(
                      "mx-auto mb-1.5 flex size-12 items-center justify-center rounded-full border-2",
                      theme.color === c.name ? "border-ink" : "border-transparent",
                    )}
                  >
                    <span className="size-9 rounded-full" style={{ background: c.value }} />
                  </span>
                  {c.name}
                </button>
              ))}
            </div>
            <h3 id="font" className="mt-6 text-[13px] leading-4 font-medium text-body">
              Font
            </h3>
            <div role="radiogroup" aria-labelledby="font" className="mt-6 space-y-2.5">
              {FONTS.map((f) => (
                <button
                  key={f.name}
                  type="button"
                  role="radio"
                  aria-checked={theme.font === f.name}
                  onClick={() => setState({ theme: { ...theme, font: f.name } })}
                  className={cx(
                    "flex h-[45px] w-full items-center gap-3 rounded-[10px] border bg-sand px-3.5 text-[13px]",
                    theme.font === f.name ? "border-ink ring-[0.5px] ring-ink" : "border-line",
                  )}
                >
                  <span className="text-[18px]" style={{ fontFamily: f.value }}>
                    Aa
                  </span>
                  {f.name}
                </button>
              ))}
            </div>
          </section>
          <section className="space-y-6 rounded-[16px] lg:h-[172px] border border-line p-7 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
            {PERKS.map(({ icon: Icon, text }) => (
              <p key={text} className="flex items-center gap-3 text-[16px] leading-[19px] text-body">
                <Icon size={19} strokeWidth={1.7} className="shrink-0" />
                {text}
              </p>
            ))}
          </section>
        </div>
      </div>
      <div className="mt-11 flex flex-wrap gap-[17px] text-[16px]">
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="h-16 rounded-[10px] px-5 font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: color }}
        >
          Complete Building the Website
        </button>
        <button
          type="button"
          onClick={() => router.push("/bookings")}
          className="h-16 rounded-[10px] border border-line bg-[#fafafa] px-9 hover:bg-sand"
        >
          Skip to Dashboard
        </button>
      </div>
    </main>
  );
}
