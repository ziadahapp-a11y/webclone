export default function StripeCTASection() {
  return (
    <section
      className="py-24 px-6 text-center"
      style={{
        background: "linear-gradient(135deg, #0a2540 0%, #1a3a5c 50%, #0a2540 100%)",
      }}
    >
      <div className="max-w-[600px] mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
          Ready to get started?
        </h2>
        <p className="text-white/70 text-lg mb-10 leading-relaxed">
          Create an account instantly, or contact us to design a custom package for your business.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="px-6 py-3.5 bg-white text-[#0a2540] font-semibold text-sm rounded-full hover:bg-gray-100 transition-colors w-full sm:w-auto text-center"
          >
            Start now
          </a>
          <a
            href="#"
            className="px-6 py-3.5 border border-white/30 bg-white/10 text-white font-semibold text-sm rounded-full hover:bg-white/20 transition-all w-full sm:w-auto text-center"
          >
            Contact sales
          </a>
        </div>
      </div>
    </section>
  );
}
