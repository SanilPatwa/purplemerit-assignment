import { BadgeCheck, ChevronDown, Image as ImageIcon, Pin, Send } from "lucide-react";
import type { Profile } from "@/lib/store";
import { cx } from "./ui";

const PLANS = [
  { title: "Community", price: "₹199", text: "Community posts & Lives" },
  { title: "Inner Circle", price: "₹599", text: "Everything + 1:1 access" },
];

/** Miniature creator site that updates with the chosen colour and font. */
export function WebsitePreview({ color, font, profile }: { color: string; font: string; profile: Profile | null }) {
  const solid = { background: color };
  const name = profile ? `${profile.first} ${profile.last}` : "Maya Chen";

  return (
    <div className="flex h-[763px] flex-col overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
      <div className="flex h-11 shrink-0 items-center gap-2 bg-[#eeede9] px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-[#d0cfca]" />
        ))}
        <span className="ml-1 truncate rounded-full bg-white px-3 py-1 font-inter text-[13px] leading-4 text-body">
          creators.app/{profile?.username ?? "aanya"}
        </span>
      </div>
      <div
        className="min-h-0 flex-1 overflow-y-auto [scrollbar-color:#8b8a94_#d9d9dc] [scrollbar-width:thin]"
        style={{ fontFamily: font }}
        tabIndex={0}
        role="region"
        aria-label="Website preview"
      >
        <div className="flex h-[39px] items-center justify-between border-b border-line px-[22px] text-[9px] font-medium">
          <div className="flex gap-[18px]">
            <span className="border-b border-ink pb-0.5 font-semibold">Home</span>
            <span className="py-px text-body">Exclusive</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Log In</span>
            <span className="rounded-[5px] px-3.5 py-1.5 text-white" style={solid}>
              Join
            </span>
            <Send size={10} />
          </div>
        </div>

        <div className="grid gap-3 px-[18px] pt-7 pb-8 sm:grid-cols-[210px_1fr_164px] lg:px-[42px]">
          <div className="space-y-3.5">
            <div className="rounded-[12px] bg-sand pb-2 text-center">
              <YogaArt />
              <div
                className="relative mx-auto -mt-[30px] size-[60px] overflow-hidden rounded-full border-2 bg-[#d9c3ae]"
                style={{ borderColor: color }}
              >
                {profile && (
                  // eslint-disable-next-line @next/next/no-img-element -- data URL made in the browser
                  <img src={profile.photo} alt="" className="size-full object-cover" />
                )}
              </div>
              <p className="mt-1 flex items-center justify-center gap-1 text-[12px] font-semibold">
                {name} <BadgeCheck size={10} />
              </p>
              <p className="mx-auto mt-2 max-w-[190px] text-[8px] leading-[10px] text-body">
                Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good,
                one mindful step at a time <b style={{ color }}>see more</b>
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5 px-3 text-[9px] leading-3 font-semibold">
                <span className="rounded-[5px] py-2 text-white" style={solid}>
                  Send Enquiry
                </span>
                <span className="flex items-center justify-center gap-1 rounded-[5px] bg-white">
                  Connect <ChevronDown size={8} />
                </span>
              </div>
            </div>
            <div className="overflow-hidden rounded-[10px] bg-sand p-2">
              <p className="text-[10px] font-semibold">Highlights</p>
              <div className="mt-2 flex gap-1.5">
                {["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"].map((t) => (
                  <div key={t} className="shrink-0 text-center text-[6px] font-medium">
                    <div className="checker mb-1 h-8 w-[31px] rounded opacity-50" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex gap-1.5 text-[8px] leading-3 font-medium">
              <span className="rounded-full bg-[#353241] px-2.5 py-1 text-white">All</span>
              <span className="rounded-full border border-line px-2.5 py-1">Members Only</span>
              <span className="rounded-full border border-line px-2.5 py-1">Public</span>
            </div>
            <p className="mt-2 text-[9px] font-semibold">Recent</p>
            <p className="mt-2 flex items-center gap-1 text-[8px] text-body">
              <Pin size={8} /> <b className="font-medium text-ink">Pinned</b> 1h ago
            </p>
            <div className="mt-1.5 grid h-[186px] grid-cols-[2.8fr_1fr_1fr] grid-rows-2 gap-0.5 overflow-hidden rounded-[8px]">
              <Tile className="row-span-2" />
              <Tile />
              <Tile />
              <Tile />
              <span className="flex items-center justify-center bg-[#4d4b47] text-[13px] font-semibold text-white">+3</span>
            </div>
            <p className="mt-2 text-[9px] font-medium">Sunday market haul + what’s in my studio bag this week</p>
            <hr className="my-2.5 border-line" />
            <p className="text-[8px] text-body">2h ago</p>
            <p className="mt-2 text-[9px] leading-[11px] font-medium">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like your
              students’ bodies, rest is a practice not a reward, and the...
            </p>
            <p className="mt-1 text-[8px] font-semibold">see more</p>
            <hr className="my-2.5 border-line" />
            <p className="text-[8px] text-body">5h ago</p>
            <div className="mt-1.5 grid h-[186px] grid-cols-[1.4fr_1fr] grid-rows-2 gap-0.5 overflow-hidden rounded-[8px]">
              <Tile className="row-span-2" />
              <Tile />
              <Tile />
            </div>
            <p className="mt-2 text-[9px] font-medium">Studio shoot</p>
            <hr className="my-2.5 border-line" />
            <p className="text-[8px] text-body">13h ago</p>
          </div>

          <div>
            <div
              className="relative h-[153px] overflow-hidden rounded-[12px] p-2.5 text-white"
              style={{ background: `linear-gradient(160deg, ${color} 10%, #17142a 85%)` }}
            >
              <span className="absolute -top-8 -right-6 size-[108px] rounded-full bg-white/10" />
              <span className="inline-block rounded bg-white/15 px-1.5 text-[6px] leading-3 font-semibold">● UPCOMING EVENT</span>
              <p className="mt-[54px] text-[11px] leading-[14px] font-semibold">Live Q&A: Building a Slow Morning Routine</p>
              <span className="mt-2.5 inline-block rounded-[5px] bg-white px-2 py-1 text-[7px] font-semibold text-ink">
                Set Reminder
              </span>
            </div>
            <div className="mt-1 flex justify-center gap-1">
              <i className="h-[3px] w-2 rounded-full bg-ink" />
              <i className="size-[3px] rounded-full bg-zinc-300" />
              <i className="size-[3px] rounded-full bg-zinc-300" />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] font-semibold">
              Subscriptions <span className="text-[7px]">View all ›</span>
            </div>
            {PLANS.map((plan) => (
              <div key={plan.title} className="mt-1.5 rounded-[8px] border border-line bg-sand p-2.5">
                <p className="text-[9px] font-medium">{plan.title}</p>
                <p className="text-[13px] font-semibold">
                  {plan.price} <span className="text-[7px] font-normal text-body">/mo</span>
                </p>
                <p className="text-[7px] text-body">{plan.text}</p>
                <span
                  className="mt-1 block rounded-[5px] py-2 text-center text-[9px] leading-3 font-semibold text-white"
                  style={solid}
                >
                  Subscribe
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Tile({ className }: { className?: string }) {
  return (
    <span className={cx("flex items-center justify-center bg-[#cfcec9] text-body", className)}>
      <ImageIcon size={11} />
    </span>
  );
}

/** Drawn stand-in for the sunset yoga photo in the design. */
function YogaArt() {
  return (
    <svg viewBox="0 0 210 219" className="block w-full rounded-[12px]" role="img" aria-label="Yoga pose at sunset">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop offset="0" stopColor="#6d7690" />
          <stop offset=".45" stopColor="#c9a2a3" />
          <stop offset=".72" stopColor="#f2a98c" />
          <stop offset=".8" stopColor="#8d6f7c" />
          <stop offset="1" stopColor="#2b2733" />
        </linearGradient>
      </defs>
      <rect width="210" height="219" fill="url(#sky)" />
      <rect y="186" width="210" height="33" fill="#1d1a22" />
      <g fill="none" stroke="#15131a" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="20" d="M112 110 C116 130 108 146 98 156" />
        <path strokeWidth="17" d="M98 158 L62 150 L64 186" />
        <path strokeWidth="15" d="M100 160 L142 184 L186 187" />
        <path strokeWidth="8" d="M112 106 C130 88 148 76 162 66 L194 50" />
        <path strokeWidth="7" d="M110 112 C130 98 150 86 170 78 L190 62" />
      </g>
      <circle cx="134" cy="88" r="12" fill="#15131a" />
    </svg>
  );
}
