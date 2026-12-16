export function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-[1170px] bg-[#fafafa] font-inter lg:min-h-[1380px]">
      <header className="relative flex h-16 items-center justify-between bg-[#f2f2f2] px-6">
        <div className="h-6 w-[110px] bg-[#bdbdbd]" />
        <nav className="absolute left-[416px] hidden gap-8 text-[14px] text-[#555] lg:flex">
          {[1, 2, 3, 4].map((n) => (
            <span key={n}>Nav {n}</span>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-[13px] font-medium sm:gap-7">
          <button type="button" onClick={onStart} className="text-[#222]">
            Sign In
          </button>
          <button type="button" onClick={onStart} className="h-[34px] rounded bg-[#1f1f1f] px-4 text-white">
            Join as a Creator
          </button>
        </div>
      </header>
      <main className="flex flex-col items-center px-6 pt-[94px] text-center">
        <p className="text-[11px] tracking-[0.12em] text-[#999]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="mt-5 max-w-[680px] text-[36px] leading-[1.2] font-bold text-[#333] sm:text-[48px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mt-5 max-w-[560px] text-[17px] leading-[22px] text-[#777]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is
          finalized.
        </p>
        <div className="mt-5 flex gap-3 text-[14px] font-medium">
          <button type="button" onClick={onStart} className="h-[42px] w-[126px] rounded bg-[#4a4a4a] text-white">
            Get Started
          </button>
          <button type="button" className="h-[42px] w-[126px] rounded border border-[#bbb] bg-white text-[#444]">
            Learn More
          </button>
        </div>
        <div className="mt-[22px] flex h-[300px] w-full max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-[13px] text-[#888] sm:h-[460px]">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  );
}
