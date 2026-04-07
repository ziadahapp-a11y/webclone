import Link from "next/link";
import { VercelLogo } from "./icons";

const footerLinks = {
  Product: ["Next.js", "Analytics", "Firewall", "Observability", "AI SDK", "Vercel CLI"],
  Solutions: ["AI Apps", "E-commerce", "Marketing", "Platforms", "Enterprise"],
  Resources: ["Documentation", "Changelog", "Blog", "Templates", "Status"],
  Company: ["About", "Careers", "Blog", "Legal", "Privacy Policy"],
};

export default function VercelFooter() {
  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-10 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/vercel" className="flex items-center gap-2 mb-4">
              <VercelLogo className="w-5 h-5 text-white" />
              <span className="text-white font-semibold text-sm">Vercel</span>
            </Link>
            <p className="text-[#666] text-xs leading-relaxed">
              Develop. Preview. Ship.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-[#666] text-xs hover:text-white transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/5 gap-4">
          <p className="text-[#666] text-xs">
            © {new Date().getFullYear()} Vercel Inc.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-[#666] text-xs hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="text-[#666] text-xs hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="text-[#666] text-xs hover:text-white transition-colors">Cookie Preferences</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
