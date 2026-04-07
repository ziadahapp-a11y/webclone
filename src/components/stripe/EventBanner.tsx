export default function StripeEventBanner() {
  return (
    <div
      className="relative py-4 px-6 text-center overflow-hidden"
      style={{
        background: "linear-gradient(90deg, #0a2540 0%, #1a3a5c 50%, #0a2540 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-sm">
        <span className="text-white/70">The internet economy conference</span>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline underline-offset-4"
        >
          Join us at Sessions
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <span className="text-white/70 hidden sm:inline">·</span>
        <span className="text-white/70">29–30 April 2026 · Moscone West, San Francisco</span>
      </div>
    </div>
  );
}
