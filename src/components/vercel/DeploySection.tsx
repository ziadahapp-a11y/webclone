const deployFeatures = [
  "Deploy automatically from git or with our CLI",
  "Wide range support for the most popular frameworks",
  "Previews for every push",
  "Automatic HTTPS for all your domains",
];

const frameworks = [
  { name: "Next.js", color: "#000" },
  { name: "Nuxt", color: "#00DC82" },
  { name: "SvelteKit", color: "#FF3E00" },
  { name: "Astro", color: "#FF5D01" },
  { name: "Remix", color: "#3992FF" },
  { name: "Vite", color: "#646CFF" },
];

export default function VercelDeploySection() {
  return (
    <section className="bg-black py-24 px-6 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Deploy your first app in seconds.
            </h2>
            <ul className="space-y-3 mb-8">
              {deployFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-[#888] text-sm">
                  <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4l2 2 3-3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Start Deploying
            </a>
          </div>

          {/* Right: framework logos */}
          <div className="relative">
            {/* Terminal window */}
            <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-[#666] font-mono">terminal</span>
              </div>
              <div className="p-5 font-mono text-sm">
                <div className="text-[#888]">
                  <span className="text-[#50e3c2]">$</span>{" "}
                  <span className="text-white">npx vercel</span>
                </div>
                <div className="mt-2 text-[#888]">
                  <span className="text-[#0070f3]">▲</span> Vercel CLI 37.8.0
                </div>
                <div className="mt-1 text-[#888]">? Set up and deploy &quot;~/my-app&quot;? [Y/n]</div>
                <div className="mt-1 text-green-400">✓ Linked to org/my-app</div>
                <div className="mt-1 text-[#888]">? Which scope do you want to deploy to? &gt; personal</div>
                <div className="mt-1 text-[#888]">🔍 Inspect: https://vercel.com/inspect/...</div>
                <div className="mt-1 text-green-400">✓ Production: https://my-app.vercel.app [3s]</div>
              </div>
            </div>

            {/* Framework pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {frameworks.map((fw) => (
                <div
                  key={fw.name}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-[#888]"
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: fw.color }} />
                  {fw.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
