"use client";

import { useState } from "react";

const tabs = [
  { id: "ai", label: "AI Apps" },
  { id: "web", label: "Web Apps" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "marketing", label: "Marketing" },
  { id: "platforms", label: "Platforms" },
];

const tabContent: Record<string, { heading: string; description: string; metric?: string }> = {
  ai: {
    heading: "Get started using our pre-built templates.",
    description: "Easily stream long-running LLM responses for a better user experience with zero-config infrastructure that's always globally performant.",
    metric: "Deploy AI Apps in seconds",
  },
  web: {
    heading: "Fast load times, zero overhead.",
    description: "With Vercel's highly optimized infrastructure and CDN, reducing bounce rates and improving SEO. Streamline content creation & publishing with built-in previews.",
    metric: "Zero config deployments",
  },
  ecommerce: {
    heading: "Commerce that converts.",
    description: "Build lightning-fast storefronts with Next.js Commerce and deliver globally with Vercel's Edge Network. Optimize for performance and conversion.",
    metric: "95% faster page loads",
  },
  marketing: {
    heading: "Launch campaigns faster.",
    description: "Give your marketing team full preview workflow with every deploy. Ship personalized landing pages and A/B tests without engineering bottlenecks.",
    metric: "Instant global deploys",
  },
  platforms: {
    heading: "Build multi-tenant platforms.",
    description: "Create platforms where customers can build their own sites. Vercel's infrastructure scales with you from zero to millions of projects.",
    metric: "Unlimited custom domains",
  },
};

export default function VercelTabsSection() {
  const [activeTab, setActiveTab] = useState("ai");
  const content = tabContent[activeTab];

  return (
    <section className="bg-black py-24 px-6 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        {/* Tab buttons */}
        <div className="flex items-center gap-1 mb-12 bg-white/5 rounded-full p-1 w-fit mx-auto flex-wrap justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-white text-black"
                  : "text-[#888] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            {content.heading}
          </h2>
          <p className="text-[#888] text-lg mb-8 leading-relaxed">{content.description}</p>
          {content.metric && (
            <a
              href="#"
              className="inline-flex items-center gap-2 text-white text-sm font-medium hover:underline underline-offset-4"
            >
              {content.metric}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
