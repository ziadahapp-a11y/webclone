const codeSnippet = `import { streamText } from 'ai'

const result = streamText({
  model: 'openai/gpt-4o',
  prompt: 'Why is the sky blue?'
})`;

const modelProviders = ["OpenAI", "xAI", "Anthropic", "Google", "Mistral"];

const topModels = [
  { rank: 1, name: "Gemini 3 Flash", pct: "28.9%" },
  { rank: 2, name: "Claude Opus 4.6", pct: "16.4%" },
  { rank: 3, name: "Grok 4.1 Fast", pct: "9.4%" },
  { rank: 4, name: "Claude Sonnet 4.6", pct: "7.9%" },
  { rank: 5, name: "GPT-5 Mini", pct: "3.6%" },
];

export default function VercelAIGatewaySection() {
  return (
    <section className="bg-black py-24 px-6 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: code block */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#888] mb-6">
              AI Gateway
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              The AI Gateway For Developers.
            </h2>
            <p className="text-[#888] text-lg mb-8 leading-relaxed">
              Effortlessly access and deploy hundreds of AI models from one interface with unified billing and observability.
            </p>

            {/* Code window */}
            <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs text-[#666]">AI SDK</span>
              </div>
              <pre className="p-5 text-sm font-mono overflow-x-auto">
                <code>
                  {codeSnippet.split("\n").map((line, i) => (
                    <div key={i}>
                      {line
                        .replace(/import/g, '\x1b')
                        .split("")
                        .map((char, j) => {
                          if (line.startsWith("import") && j < 6)
                            return <span key={j} className="text-[#ff79c6]">{char}</span>;
                          if (line.startsWith("import") && line.includes("from") && j >= line.indexOf("from") && j < line.indexOf("from") + 4)
                            return <span key={j} className="text-[#ff79c6]">{char}</span>;
                          if (line.startsWith("const") && j < 5)
                            return <span key={j} className="text-[#ff79c6]">{char}</span>;
                          if (char === "'" || char === '"')
                            return <span key={j} className="text-[#f1fa8c]">{char}</span>;
                          return <span key={j} className="text-[#f8f8f2]">{char}</span>;
                        })}
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            {/* Provider logos */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="text-xs text-[#666]">Use it with</span>
              {modelProviders.map((p) => (
                <span key={p} className="text-xs text-[#888] border border-white/10 px-2.5 py-1 rounded-full">
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Right: model leaderboard */}
          <div>
            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/5">
                <span className="text-xs text-[#888] uppercase tracking-wider">Top models — Apr 2026</span>
              </div>
              <div className="divide-y divide-white/5">
                {topModels.map((model) => (
                  <div key={model.rank} className="flex items-center gap-4 px-5 py-3 hover:bg-white/[0.02] transition-colors">
                    <span className="text-[#555] text-xs w-4 shrink-0">{model.rank}</span>
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium mb-1">{model.name}</div>
                      <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-white/40"
                          style={{ width: model.pct }}
                        />
                      </div>
                    </div>
                    <span className="text-[#888] text-xs shrink-0">{model.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
