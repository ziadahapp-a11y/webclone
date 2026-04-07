import Link from "next/link";

export default function StripeHeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-32 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a2540 0%, #1a3a5c 30%, #635bff 70%, #80d0c7 100%)",
      }}
    >
      {/* Gradient mesh overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #80d0c7 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #635bff 0%, transparent 70%)",
          }}
        />
        {/* Wave effect */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
            fill="white"
            fillOpacity="0.05"
          />
          <path
            d="M0,80 C360,40 720,110 1080,70 C1260,50 1380,80 1440,90 L1440,120 L0,120 Z"
            fill="white"
            fillOpacity="0.05"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
          Financial infrastructure to grow your revenue.
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Accept payments, offer financial services and implement custom revenue models – from your first transaction to your billionth.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#"
            className="px-6 py-3.5 bg-white text-[#0a2540] font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-white/20 transition-all w-full sm:w-auto text-center"
          >
            Get started
          </Link>
          <Link
            href="#"
            className="px-6 py-3.5 bg-white/15 border border-white/30 text-white font-semibold text-sm rounded-full hover:bg-white/25 transition-all w-full sm:w-auto text-center"
          >
            Contact sales
          </Link>
        </div>
      </div>
    </section>
  );
}
