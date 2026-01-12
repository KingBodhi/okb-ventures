import Link from "next/link";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/okbventures/", icon: "in" },
  { name: "X", href: "https://x.com/okbventures", icon: "𝕏" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--dark-bg)] py-16 border-t border-[var(--gold)]/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-cinzel text-white tracking-[0.15em] uppercase text-lg mb-4">
              OKB Ventures
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              A multi-stage venture fund investing in transformative companies that impact Oklahoma and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--gold-light)] tracking-[0.15em] uppercase text-sm font-semibold mb-4">
              Navigate
            </h4>
            <div className="flex flex-col gap-2">
              <Link href="/thesis" className="text-sm text-gray-400 hover:text-[var(--gold-light)] transition-colors">
                Investment Thesis
              </Link>
              <Link href="/portfolio" className="text-sm text-gray-400 hover:text-[var(--gold-light)] transition-colors">
                Portfolio
              </Link>
              <Link href="/team" className="text-sm text-gray-400 hover:text-[var(--gold-light)] transition-colors">
                Team
              </Link>
              <Link href="/news" className="text-sm text-gray-400 hover:text-[var(--gold-light)] transition-colors">
                News
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[var(--gold-light)] tracking-[0.15em] uppercase text-sm font-semibold mb-4">
              Contact
            </h4>
            <Link
              href="mailto:invest@okbventures.com"
              className="text-sm text-gray-400 hover:text-[var(--gold-light)] transition-colors"
            >
              invest@okbventures.com
            </Link>
            <p className="text-sm text-gray-500 mt-4">
              Ponca City, Oklahoma
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[var(--gold-light)] tracking-[0.15em] uppercase text-sm font-semibold mb-4">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[var(--gold)]/30 flex items-center justify-center text-gray-400 hover:text-[var(--gold-light)] hover:border-[var(--gold)] transition-colors text-sm"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[var(--gold)]/20 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} OKB Ventures. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600">A subsidiary of</span>
            <Link
              href="https://oklahomabillionaire.com"
              target="_blank"
              className="text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
            >
              Oklahoma Billionaire
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
