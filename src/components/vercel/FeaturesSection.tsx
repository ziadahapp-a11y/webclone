import { ZapIcon, ShieldIcon, GlobeIcon } from "./icons";

const features = [
  {
    icon: ZapIcon,
    title: "Framework-Defined Infrastructure",
    description:
      "From code to infrastructure in one git push. Vercel deeply understands your app to provision the right resources and optimize for high-performance apps.",
  },
  {
    icon: GlobeIcon,
    title: "Deploy once, deliver everywhere.",
    description:
      "When you push code to Vercel, we make it instantly available across the globe via our Edge Network with 99.99% uptime SLA.",
  },
  {
    icon: ZapIcon,
    title: "Fluid Compute",
    description:
      "A compute model for all workloads. With Active CPU pricing, you only pay for what you use. No idle costs, no cold starts at scale.",
  },
  {
    icon: ShieldIcon,
    title: "AI Gateway",
    description:
      "The AI Gateway For Developers. Effortlessly access and deploy hundreds of AI models from one interface with unified billing.",
  },
];

export default function VercelFeaturesSection() {
  return (
    <section className="bg-black py-24 px-6 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[#888] uppercase tracking-widest mb-3">
            Your product, delivered.
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight max-w-2xl mx-auto">
            Security, speed, and AI included.
          </h2>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="bg-black p-8 hover:bg-white/[0.02] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mb-4 group-hover:bg-white/15 transition-colors">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#888] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
