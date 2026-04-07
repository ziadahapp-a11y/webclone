const caseStudies = [
  {
    company: "Hertz",
    headline: "Hertz unifies commerce with Stripe.",
    stats: [
      { value: "160", label: "countries" },
      { value: "11K+", label: "locations globally" },
    ],
    products: ["Payments", "Terminal", "Connect", "Radar", "Sigma"],
    color: "#ffcc00",
  },
  {
    company: "URBN",
    headline: "URBN consolidates $5 billion in revenue onto Stripe.",
    stats: [
      { value: "5+", label: "consumer brands" },
      { value: "700+", label: "store locations" },
    ],
    products: ["Payments", "Terminal", "Connect", "Sigma", "Radar"],
    color: "#635bff",
  },
  {
    company: "Instacart",
    headline: "Instacart powers online grocery delivery with Stripe.",
    stats: [
      { value: "600K+", label: "shoppers" },
      { value: "1.8K", label: "retail partners" },
    ],
    products: ["Payments", "Connect", "Data Pipeline", "Issuing"],
    color: "#00d924",
  },
];

const testimonials = [
  {
    quote:
      "With Stripe, we have a global technology partner to help our customers keep growing and evolving.",
    author: "Kurtis Moyer",
    role: "Lead Product Manager of Payments, Mindbody",
  },
  {
    quote:
      "Tap to Pay on iPhone offers a remarkable payment experience that actually surprises and delights customers.",
    author: "Darren Ford",
    role: "Product Manager, ServiceM8",
  },
  {
    quote:
      "Partnering with Stripe has allowed us to make a meaningful impact on small businesses by reducing payment times.",
    author: "Mark Rees",
    role: "CTO, Xero",
  },
];

export default function StripeSocialProofSection() {
  return (
    <section className="bg-[#f6f9fc] py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0a2540] mb-4">
            Powering businesses of all sizes.
          </h2>
          <p className="text-[#425466] text-lg max-w-xl mx-auto">
            Run your business on a reliable platform that adapts to your needs.
          </p>
        </div>

        {/* Case studies */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {caseStudies.map((cs, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
              <div
                className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: `${cs.color}20`, color: cs.color }}
              >
                {cs.company}
              </div>
              <h3 className="text-[#0a2540] font-bold text-lg mb-4 leading-snug">
                {cs.headline}
              </h3>
              <div className="flex gap-4 mb-4">
                {cs.stats.map((stat, j) => (
                  <div key={j}>
                    <div className="text-2xl font-extrabold text-[#0a2540]">{stat.value}</div>
                    <div className="text-xs text-[#425466]">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cs.products.map((p) => (
                  <span
                    key={p}
                    className="text-xs text-[#425466] bg-gray-100 px-2.5 py-1 rounded-full"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
              <p className="text-[#0a2540] text-base leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <div className="text-sm font-semibold text-[#0a2540]">{t.author}</div>
                <div className="text-xs text-[#425466] mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
