import type { Metadata } from "next";
import ContactForms from "@/components/ContactForms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with OKB Ventures—whether you're a founder seeking funding, an investor interested in partnership, or just want to connect.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <p className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Let&apos;s Connect
          </p>
          <h1 className="font-cinzel text-white text-4xl md:text-6xl tracking-[0.1em] uppercase mb-6 animate-fade-in animate-delay-100">
            Contact Us
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-8 animate-fade-in animate-delay-200" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto animate-fade-in animate-delay-200">
            Whether you&apos;re a founder, investor, or just want to learn more—we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Forms */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <ContactForms />
        </div>
      </section>

      {/* Additional Contact Info */}
      <section className="py-16 px-6 bg-[var(--muted)]">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">📍</span>
              </div>
              <h3 className="font-cinzel text-lg tracking-[0.05em] mb-2">Location</h3>
              <p className="text-[var(--muted-foreground)] text-sm">
                Ponca City, Oklahoma
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">✉️</span>
              </div>
              <h3 className="font-cinzel text-lg tracking-[0.05em] mb-2">Email</h3>
              <a
                href="mailto:invest@okbventures.com"
                className="text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors text-sm"
              >
                invest@okbventures.com
              </a>
            </div>

            <div>
              <div className="w-12 h-12 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">⏱️</span>
              </div>
              <h3 className="font-cinzel text-lg tracking-[0.05em] mb-2">Response Time</h3>
              <p className="text-[var(--muted-foreground)] text-sm">
                Within 2 weeks
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
