import type { CSSProperties } from "react";
import { PaymentsIcon, BillingIcon, RadarIcon, IssuingIcon, ConnectIcon } from "./icons";

const products: {
  icon: React.ComponentType<{ className?: string; style?: CSSProperties }>;
  color: string;
  title: string;
  description: string;
  link: string;
}[] = [
  {
    icon: PaymentsIcon,
    color: "#635bff",
    title: "Accept and optimise payments globally",
    description:
      "Online and in person. A complete payment platform with simple pricing, so you can build and grow your business.",
    link: "Explore Payments",
  },
  {
    icon: BillingIcon,
    color: "#0073e6",
    title: "Enable any billing model",
    description:
      "Subscriptions, usage-based billing, custom pricing – Stripe Billing handles every revenue model.",
    link: "Explore Billing",
  },
  {
    icon: RadarIcon,
    color: "#00d924",
    title: "Monetise through agentic commerce",
    description:
      "Sell your products and services through AI agents using the Stripe Agentic Commerce Protocol.",
    link: "Explore Agentic Commerce",
  },
  {
    icon: IssuingIcon,
    color: "#ff782a",
    title: "Create a card issuing programme",
    description:
      "Issue physical and virtual cards to your customers and employees, with full spend controls.",
    link: "Explore Issuing",
  },
  {
    icon: ConnectIcon,
    color: "#e90d7b",
    title: "Embed payments in your platform",
    description:
      "Stripe Connect lets you build payments into your marketplace or platform, fast.",
    link: "Explore Connect",
  },
];

export default function StripeProductsSection() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0a2540] mb-4 leading-tight">
            Flexible solutions for every business model.
          </h2>
          <p className="text-[#425466] text-lg max-w-2xl mx-auto">
            Grow your business with a comprehensive set of payments and financial tools — designed to work individually or together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all cursor-pointer"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${product.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: product.color }} />
                </div>
                <h3 className="text-[#0a2540] font-bold text-lg mb-2 leading-snug">
                  {product.title}
                </h3>
                <p className="text-[#425466] text-sm leading-relaxed mb-4">
                  {product.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-semibold transition-all duration-200"
                  style={{ color: product.color }}
                >
                  {product.link}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
