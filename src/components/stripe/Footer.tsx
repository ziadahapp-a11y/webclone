import Link from "next/link";
import { StripeLogo } from "./icons";

const footerLinks = {
  Products: ["Payments", "Billing", "Connect", "Radar", "Issuing", "Capital", "Terminal"],
  Developers: ["Documentation", "API Reference", "API Changelog", "Stripe CLI", "SDKs & Libraries", "Open Source"],
  Company: ["About Stripe", "Customers", "Jobs", "Blog", "Press", "Stripe Sessions"],
  Support: ["Support Center", "Contact Us", "Documentation", "System Status", "Privacy & Terms"],
};

export default function StripeFooter() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-10 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/stripe" className="flex items-center mb-4">
              <StripeLogo className="h-6 w-auto" />
            </Link>
            <p className="text-[#425466] text-xs leading-relaxed">
              Financial infrastructure for the internet.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[#0a2540] text-xs font-bold uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-[#425466] text-xs hover:text-[#0a2540] transition-colors"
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
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-gray-100 gap-4">
          <p className="text-[#425466] text-xs">
            © {new Date().getFullYear()} Stripe, Inc.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-[#425466] text-xs hover:text-[#0a2540] transition-colors">Privacy & Terms</Link>
            <Link href="#" className="text-[#425466] text-xs hover:text-[#0a2540] transition-colors">Cookie Settings</Link>
            <Link href="#" className="text-[#425466] text-xs hover:text-[#0a2540] transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
