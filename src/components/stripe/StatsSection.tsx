const stats = [
  { value: "135+", label: "currencies and payment methods supported" },
  { value: "US$1.9tn", label: "in payments volume processed in 2025" },
  { value: "99.999%", label: "historical uptime for Stripe services" },
  { value: "200M+", label: "active subscriptions managed on Stripe Billing" },
];

export default function StripeStatsSection() {
  return (
    <section className="bg-white py-20 px-6 border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-center text-sm font-semibold text-[#425466] uppercase tracking-widest mb-12">
          The backbone of global commerce
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] mb-2">
                {stat.value}
              </div>
              <p className="text-sm text-[#425466] leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
