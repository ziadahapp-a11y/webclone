export default function VercelCTASection() {
  return (
    <section className="bg-black py-32 px-6 border-t border-white/5 text-center">
      <div className="max-w-[600px] mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
          Start Deploying
        </h2>
        <p className="text-[#888] text-lg mb-10 leading-relaxed">
          Join millions of developers building and deploying on Vercel.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#"
            className="px-6 py-3 bg-white text-black font-semibold text-sm rounded-lg hover:bg-gray-100 transition-colors w-full sm:w-auto text-center"
          >
            Talk to an Expert
          </a>
          <a
            href="#"
            className="px-6 py-3 bg-white/5 border border-white/15 text-white font-medium text-sm rounded-lg hover:bg-white/10 transition-all w-full sm:w-auto text-center"
          >
            Get an Enterprise Trial
          </a>
        </div>
      </div>
    </section>
  );
}
