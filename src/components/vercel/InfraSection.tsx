export default function VercelInfraSection() {
  return (
    <section className="bg-black py-24 px-6 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
          Scale your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            app
          </span>
        </h2>
        <p className="text-[#888] text-xl mb-3">without compromising</p>

        <div className="relative mt-16 rounded-2xl overflow-hidden border border-white/10">
          {/* Globe / infrastructure visualization mock */}
          <div
            className="h-[320px] flex items-center justify-center relative overflow-hidden"
            style={{
              background: "radial-gradient(ellipse at center, #0a0a2e 0%, #000 70%)",
            }}
          >
            {/* Concentric circles */}
            {[320, 260, 200, 140, 80].map((size, i) => (
              <div
                key={i}
                className="absolute rounded-full border border-white/[0.06]"
                style={{
                  width: size,
                  height: size,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}

            {/* Center dot */}
            <div className="w-3 h-3 rounded-full bg-white absolute z-10 shadow-[0_0_20px_8px_rgba(255,255,255,0.3)]" />

            {/* Nodes */}
            {[
              { x: "-120px", y: "-60px", label: "SFO" },
              { x: "130px", y: "-80px", label: "LHR" },
              { x: "80px", y: "90px", label: "SYD" },
              { x: "-100px", y: "100px", label: "GRU" },
              { x: "0px", y: "-130px", label: "CDG" },
            ].map((node, i) => (
              <div
                key={i}
                className="absolute flex flex-col items-center gap-1"
                style={{ transform: `translate(${node.x}, ${node.y})` }}
              >
                <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_3px_rgba(96,165,250,0.5)]" />
                <span className="text-[10px] text-[#888] font-mono">{node.label}</span>
              </div>
            ))}

            {/* Text overlay */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <p className="text-[#888] text-sm">Deploy once, deliver everywhere.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
