import type { Metadata } from "next";
import Link from "next/link";
import { getMembersByType, ensureSeedTeam } from "@/lib/team";
import type { TeamMember } from "@/lib/db";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the team behind OKB Ventures—experienced operators and investors building the future of Oklahoma.",
};

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="venture-card group">
      <div className="flex flex-col items-center text-center">
        {/* Photo placeholder */}
        <div className="w-24 h-24 bg-[var(--muted)] rounded-full flex items-center justify-center mb-4 overflow-hidden">
          {member.photo_url ? (
            <img
              src={member.photo_url}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-3xl text-[var(--muted-foreground)]">
              {member.name.charAt(0)}
            </span>
          )}
        </div>

        <h3 className="font-cinzel text-lg tracking-[0.05em] group-hover:text-[var(--gold)] transition-colors">
          {member.name}
        </h3>
        <p className="text-sm text-[var(--gold)] mb-4">{member.title}</p>

        {member.bio && (
          <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-4 line-clamp-4">
            {member.bio}
          </p>
        )}

        {/* Social Links */}
        <div className="flex gap-3 mt-auto pt-4">
          {member.linkedin_url && (
            <Link
              href={member.linkedin_url}
              target="_blank"
              className="w-8 h-8 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors text-xs"
            >
              in
            </Link>
          )}
          {member.twitter_url && (
            <Link
              href={member.twitter_url}
              target="_blank"
              className="w-8 h-8 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors text-xs"
            >
              𝕏
            </Link>
          )}
          {member.email && (
            <Link
              href={`mailto:${member.email}`}
              className="w-8 h-8 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors text-xs"
            >
              @
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TeamPage() {
  ensureSeedTeam();

  const leadership = getMembersByType("leadership");
  const advisory = getMembersByType("advisory");
  const partners = getMembersByType("partner");

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <p className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Our People
          </p>
          <h1 className="font-cinzel text-white text-4xl md:text-6xl tracking-[0.1em] uppercase mb-6 animate-fade-in animate-delay-100">
            Team
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-8 animate-fade-in animate-delay-200" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto animate-fade-in animate-delay-200">
            Experienced operators and investors committed to building the future of Oklahoma.
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      {leadership.length > 0 && (
        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Leadership</p>
              <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
                Managing Team
              </h2>
              <div className="heading-divider" />
            </div>

            <div className={`grid gap-8 ${leadership.length === 1 ? 'max-w-md mx-auto' : leadership.length === 2 ? 'md:grid-cols-2 max-w-2xl mx-auto' : 'md:grid-cols-3'}`}>
              {leadership.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Advisory Section */}
      {advisory.length > 0 && (
        <section className="py-24 px-6 bg-[var(--muted)]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Advisors</p>
              <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
                Advisory Board
              </h2>
              <div className="heading-divider" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {advisory.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Partners Section */}
      {partners.length > 0 && (
        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Network</p>
              <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
                Partners
              </h2>
              <div className="heading-divider" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Values Section */}
      <section className="py-24 px-6 bg-[var(--dark-bg)] dark-section">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">Our Values</p>
          <h2 className="font-cinzel text-white text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
            What Drives Us
          </h2>
          <div className="w-16 h-0.5 bg-[var(--gold-light)] mx-auto mb-12" />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[var(--gold)]/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-cinzel text-[var(--gold-light)] text-lg tracking-[0.05em] mb-2">
                Conviction
              </h3>
              <p className="text-gray-400 text-sm">
                We make bold bets on exceptional founders and stand behind them through challenges.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-[var(--gold)]/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="font-cinzel text-[var(--gold-light)] text-lg tracking-[0.05em] mb-2">
                Integrity
              </h3>
              <p className="text-gray-400 text-sm">
                We do what we say, honor our commitments, and operate with transparency.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-[var(--gold)]/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="font-cinzel text-[var(--gold-light)] text-lg tracking-[0.05em] mb-2">
                Impact
              </h3>
              <p className="text-gray-400 text-sm">
                Every investment we make is aimed at creating lasting value for Oklahoma and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Join Us</p>
          <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
            Want to Work Together?
          </h2>
          <div className="heading-divider" />
          <p className="text-[var(--muted-foreground)] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            We're always looking for talented people to join our team or partner with us on new ventures.
          </p>
          <Link href="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
