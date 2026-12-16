const LINES = ["68%", "44%", "68%", "44%", "68%", "44%"];

/** Placeholder page body used by the design for everything outside Bookings. */
export function Skeleton({ title, text }: { title: string; text: string }) {
  return (
    <div className="max-w-[1174px] px-4 pt-8 pb-10 lg:px-[34px] lg:pr-[40px]">
      <h1 className="text-[24px] leading-8 font-semibold">{title}</h1>
      <p className="mt-5 text-[14px] leading-5 text-body">{text}</p>
      <div aria-hidden className="mt-5 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[110px] rounded-[12px] border border-line p-5">
            <div className="h-2.5 w-[90px] max-w-full rounded-full bg-[#d8d7d0]" />
            <div className="mt-2.5 h-[22px] w-[62px] rounded-[6px] bg-[#e2e1e8]" />
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-6 grid gap-4 md:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-[380px] space-y-3 rounded-[12px] border border-line p-5">
            {LINES.map((width, n) => (
              <div key={n} className={`h-2.5 rounded-full ${n ? "bg-[#e2e1e8]" : "bg-[#d8d7d0]"}`} style={{ width }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
