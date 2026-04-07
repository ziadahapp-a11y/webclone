import Link from "next/link";
import { ArrowRightIcon } from "./icons";

const statBadges = [
  "build times went from 7m to 40s.",
  "saw a 95% reduction in page load times.",
  "saw 24x faster builds.",
];

export default function VercelHeroSection() {
  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center text-center overflow-hidden pt-20 pb-32 px-6">
      {/* Gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Announcement banner */}
      <Link
        href="#"
        className="group inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-sm text-[#888] hover:border-white/30 hover:text-white transition-all duration-200"
      >
        <span className="text-white text-xs font-medium bg-white/10 px-2 py-0.5 rounded-full">New</span>
        <span>Get started with Vercel Workflow SDK</span>
        <ArrowRightIcon className="w-3 h-3 text-[#888] group-hover:translate-x-0.5 transition-transform" />
      </Link>

      {/* Heading */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl mb-6">
        Build and deploy on the{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/60">
          AI Cloud.
        </span>
      </h1>

      <p className="text-lg sm:text-xl text-[#888] max-w-xl mb-8 leading-relaxed">
        Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web.
      </p>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-12">
        <Link
          href="#"
          className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-100 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L1 13h12L7 1z" fill="black" />
          </svg>
          Start Deploying
        </Link>
        <Link
          href="#"
          className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/15 text-white text-sm font-medium rounded-lg hover:bg-white/10 hover:border-white/30 transition-all"
        >
          Get a Demo
        </Link>
      </div>

      {/* Social proof stats */}
      <div className="flex flex-col sm:flex-row items-center gap-2 flex-wrap justify-center">
        {statBadges.map((stat, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#888]"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
            {stat}
          </div>
        ))}
      </div>
    </section>
  );
}
