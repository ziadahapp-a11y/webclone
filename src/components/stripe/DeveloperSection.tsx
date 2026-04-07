const codeSnippet = `// Create a payment intent
const paymentIntent = await stripe.paymentIntents.create({
  amount: 2000,
  currency: 'usd',
  payment_method_types: ['card'],
});

// Confirm the payment
const { error, paymentIntent: result } =
  await stripe.confirmCardPayment(
    paymentIntent.client_secret,
    { payment_method: { card: cardElement } }
  );`;

const apiStats = [
  { value: "500M+", label: "API requests per day" },
  { value: "10K+", label: "API requests per second" },
  { value: "150K+", label: "transactions per minute" },
];

export default function StripeDeveloperSection() {
  return (
    <section className="bg-white py-24 px-6 border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f3f2ff] text-[#635bff] text-xs font-semibold mb-6">
              Developer tools
            </div>
            <h2 className="text-4xl font-extrabold text-[#0a2540] mb-4 leading-tight">
              Reliable, extensible infrastructure for every stack.
            </h2>
            <p className="text-[#425466] text-lg mb-8 leading-relaxed">
              Adapt Stripe to your business needs with flexible integration options, rich documentation, and AI-powered developer tools.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {apiStats.map((stat, i) => (
                <div key={i} className="text-center p-4 bg-[#f6f9fc] rounded-xl">
                  <div className="text-xl font-extrabold text-[#0a2540] mb-1">{stat.value}</div>
                  <div className="text-xs text-[#425466] leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#635bff] text-white text-sm font-semibold rounded-full hover:bg-[#4f46e5] transition-colors"
              >
                View developer docs
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-[#0a2540] text-sm font-medium rounded-full hover:border-gray-300 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Right: code window */}
          <div>
            <div className="bg-[#0a2540] rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-white/40 font-mono">payment.js</span>
              </div>
              <pre className="p-6 text-sm font-mono text-[#8892a4] overflow-x-auto leading-relaxed">
                <code>
                  {codeSnippet.split("\n").map((line, i) => {
                    const isComment = line.trim().startsWith("//");
                    const isKeyword = /^(const|await|import|from)\b/.test(line.trim());
                    return (
                      <div key={i}>
                        {isComment ? (
                          <span className="text-[#546f8a]">{line}</span>
                        ) : isKeyword ? (
                          <span className="text-[#c678dd]">{line}</span>
                        ) : (
                          <span>{line}</span>
                        )}
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
