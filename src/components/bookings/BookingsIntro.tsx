import { ArrowUpRight, CalendarDays, Handshake } from "lucide-react";
import Link from "next/link";

const SETUP = "/bookings/availability";

export function BookingsIntro() {
  return (
    <div className="max-w-[1174px] px-4 pt-10 pb-10 lg:px-10">
      <h1 className="text-[28px] leading-9 font-semibold">Bookings</h1>
      <p className="mt-1 text-[14px] leading-[18px] text-body">Get booked for 1:1 calls by fans and brands.</p>

      <section className="relative mt-5 overflow-hidden rounded-[24px] bg-ink px-6 py-12 text-white md:h-[404px] md:px-14 md:py-[52px]">
        <p className="text-[12px] leading-4 font-semibold tracking-[2px] text-[#aaa8b4]">BOOKINGS · 1:1 CALLS</p>
        <h2 className="mt-[18px] text-[30px] leading-[1.2] font-semibold md:text-[38px] md:leading-[46px]">
          Get paid for your time,
          <br />
          and let brands come to you
        </h2>
        <p className="mt-[18px] max-w-[520px] text-[16px] leading-[25px] text-silver">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and
          approve every request.
        </p>
        <Link
          href={SETUP}
          className="mt-[18px] inline-flex h-12 items-center gap-2 rounded-[12px] bg-white px-[22px] text-[15px] font-semibold text-ink hover:bg-zinc-100"
        >
          Set up bookings <ArrowUpRight size={16} strokeWidth={1.6} />
        </Link>
        <p className="mt-[18px] text-[13px] leading-[17px] text-[#9695a0]">
          Takes about 3 minutes. Nothing goes live until you share your link.
        </p>
        <HeroArt />
      </section>

      <section className="mt-5 rounded-[20px] border border-line">
        <div className="flex h-[53px] items-center justify-between gap-4 border-b border-line px-4 md:px-7">
          <p className="text-[12px] font-semibold tracking-[1.6px] text-body">GET STARTED · 2 STEPS + 2 IS OPTIONAL</p>
          <p className="flex items-center gap-1 text-[12px] font-medium whitespace-nowrap text-body">
            <i className="h-1 w-7 rounded-full bg-line" />
            <i className="mr-1.5 h-1 w-7 rounded-full bg-line" />0 of 2 done
          </p>
        </div>
        <div className="grid md:grid-cols-2">
          <div className="p-5 pb-7 md:px-7 md:pt-6">
            <StepNumber>1</StepNumber>
            <h3 className="mt-2.5 text-[17px] leading-[22px] font-semibold">Set your hours & prices</h3>
            <p className="mt-2.5 text-[14px] leading-[21px] text-body">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <Link
              href={SETUP}
              className="mt-6 inline-flex h-[33px] items-center gap-2 rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold text-white hover:bg-black"
            >
              <CalendarDays size={14} strokeWidth={1.6} /> Set hours & prices
            </Link>
          </div>
          <div className="border-t border-line p-5 pb-7 md:border-t-0 md:border-l md:px-7 md:pt-6">
            <StepNumber>2</StepNumber>
            <h3 className="mt-2.5 flex items-center gap-2 text-[17px] leading-[22px] font-semibold">
              Let AI take brand calls
              <span className="rounded-full bg-panel px-2.5 text-[11px] leading-[22px] font-medium text-text">Optional</span>
            </h3>
            <p className="mt-2.5 text-[14px] leading-[21px] text-body">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

const StepNumber = ({ children }: { children: string }) => (
  <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-panel text-[13px] font-semibold text-text">{children}</span>
);

/** Positions and sizes are the design's, inside its 360 × 300 artwork box. */
function HeroArt() {
  return (
    <div aria-hidden className="pointer-events-none absolute top-[52px] right-14 hidden h-[300px] w-[360px] xl:block">
      <span className="absolute top-[60px] left-[140px] size-[180px] rounded-full border-[1.5px] border-white/12" />
      <span className="absolute top-0 left-20 size-[300px] rounded-full border-[1.5px] border-white/9" />
      <span className="absolute -top-[60px] left-5 size-[420px] rounded-full border-[1.5px] border-white/7" />
      <div className="absolute top-[70px] left-[34px] w-[260px] origin-top-left rotate-3 rounded-[14px] bg-white p-4 text-ink shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-panel text-[9px] font-semibold text-text">P</span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] leading-[17px] font-semibold">Priya Sharma</p>
            <p className="mt-px text-[11px] leading-[14px] whitespace-nowrap text-body">Video · 30 min · Thu 4:00 PM</p>
          </div>
          <p className="text-[13px] font-semibold">₹1,500</p>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center text-[13px] leading-[33px] font-semibold">
          <span className="rounded-[10px] border border-line">Decline</span>
          <span className="rounded-[10px] bg-ink leading-[35px] text-white">Accept</span>
        </div>
      </div>
      <p className="absolute top-[210px] left-[150px] flex items-center gap-1.5 rounded-full bg-white px-2.5 text-[11px] leading-[26px] font-semibold text-ink shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <Handshake size={12} strokeWidth={1.6} /> Nike wants a collab call
      </p>
    </div>
  );
}
