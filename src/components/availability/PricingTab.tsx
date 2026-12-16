import type { State } from "@/lib/store";

const CALLS = [
  { key: "video30", label: "Video call", minutes: 30 },
  { key: "video15", label: "Video call", minutes: 15 },
  { key: "voice15", label: "Voice call", minutes: 15 },
] as const;

/** The design has a Pricing tab but no screen for it, so this follows the Weekly hours card. */
export function PricingTab({ prices, onChange }: { prices: State["prices"]; onChange: (p: State["prices"]) => void }) {
  return (
    <section className="mt-6 max-w-[716px] rounded-[14px] border border-line p-5 sm:p-6">
      <h2 className="text-[16px] leading-[21px] font-semibold">Call prices</h2>
      <p className="mt-1 text-[13px] leading-[18px] text-body">What fans pay for each call. Brands agree their budget with you.</p>
      <ul className="mt-3 divide-y divide-line">
        {CALLS.map(({ key, label, minutes }) => (
          <li key={key} className="flex items-center justify-between gap-4 py-3">
            <label htmlFor={key} className="text-[14px] font-semibold">
              {label} <span className="ml-2 text-[13px] font-normal text-body">{minutes} min</span>
            </label>
            <span className="flex h-[33px] items-center gap-1 rounded-[8px] border border-edge px-3 text-[13px] font-medium focus-within:border-ink">
              ₹
              <input
                id={key}
                inputMode="numeric"
                value={prices[key]}
                onChange={(e) => onChange({ ...prices, [key]: Number(e.target.value.replace(/\D/g, "").slice(0, 6)) })}
                className="w-16 text-right outline-none"
              />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
