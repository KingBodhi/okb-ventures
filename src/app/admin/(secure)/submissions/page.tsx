"use client";

import { useState, useEffect } from "react";

type TabType = "pitches" | "investors" | "contacts";

interface Pitch {
  id: number;
  first_name: string | null;
  last_name: string | null;
  email: string;
  company_name: string;
  website: string | null;
  stage: string | null;
  sector: string | null;
  location: string | null;
  funding_amount: string | null;
  pitch_summary: string;
  deck_url: string | null;
  created_at: string;
}

interface Investor {
  id: number;
  first_name: string | null;
  last_name: string | null;
  email: string;
  phone: string | null;
  organization: string | null;
  investor_type: string | null;
  investment_interest: string | null;
  message: string | null;
  created_at: string;
}

interface Contact {
  id: number;
  first_name: string | null;
  last_name: string | null;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

interface Stats {
  investors: number;
  pitches: number;
  contacts: number;
  total: number;
}

export default function AdminSubmissionsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("pitches");
  const [loading, setLoading] = useState(true);
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [investors, setInvestors] = useState<Investor[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [stats, setStats] = useState<Stats>({ investors: 0, pitches: 0, contacts: 0, total: 0 });
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/admin/submissions")
      .then((res) => res.json())
      .then((data) => {
        setPitches(data.pitches || []);
        setInvestors(data.investors || []);
        setContacts(data.contacts || []);
        setStats(data.stats || { investors: 0, pitches: 0, contacts: 0, total: 0 });
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const tabs: { value: TabType; label: string; count: number }[] = [
    { value: "pitches", label: "Founder Pitches", count: stats.pitches },
    { value: "investors", label: "Investor Inquiries", count: stats.investors },
    { value: "contacts", label: "General Contact", count: stats.contacts },
  ];

  if (loading) {
    return <div className="text-center py-8">Loading submissions...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Submissions</h1>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-[var(--admin-border)] p-4 text-center">
          <p className="text-2xl font-bold text-[var(--admin-accent)]">{stats.total}</p>
          <p className="text-sm text-[var(--muted-foreground)]">Total</p>
        </div>
        {tabs.map((tab) => (
          <div
            key={tab.value}
            className="bg-white rounded-lg border border-[var(--admin-border)] p-4 text-center cursor-pointer hover:border-[var(--admin-accent)] transition-colors"
            onClick={() => setActiveTab(tab.value)}
          >
            <p className="text-2xl font-bold">{tab.count}</p>
            <p className="text-sm text-[var(--muted-foreground)]">{tab.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-2 text-sm rounded transition-colors ${
              activeTab === tab.value
                ? "bg-[var(--admin-accent)] text-white"
                : "bg-[var(--admin-muted)] text-[var(--muted-foreground)] hover:bg-gray-200"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Pitches List */}
      {activeTab === "pitches" && (
        <div className="space-y-4">
          {pitches.length === 0 ? (
            <div className="bg-white rounded-lg border border-[var(--admin-border)] p-8 text-center text-[var(--muted-foreground)]">
              No founder pitches yet.
            </div>
          ) : (
            pitches.map((pitch) => (
              <div
                key={pitch.id}
                className="bg-white rounded-lg border border-[var(--admin-border)] overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-[var(--admin-muted)]"
                  onClick={() => setExpanded(expanded === pitch.id ? null : pitch.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{pitch.company_name}</h3>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {pitch.first_name} {pitch.last_name} • {pitch.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                        {pitch.stage || "Unknown Stage"}
                      </span>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">
                        {new Date(pitch.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                {expanded === pitch.id && (
                  <div className="px-4 pb-4 border-t border-[var(--admin-border)] pt-4 space-y-3">
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-[var(--muted-foreground)]">Sector:</span>{" "}
                        {pitch.sector || "-"}
                      </div>
                      <div>
                        <span className="text-[var(--muted-foreground)]">Location:</span>{" "}
                        {pitch.location || "-"}
                      </div>
                      <div>
                        <span className="text-[var(--muted-foreground)]">Seeking:</span>{" "}
                        {pitch.funding_amount || "-"}
                      </div>
                    </div>
                    {pitch.website && (
                      <div className="text-sm">
                        <span className="text-[var(--muted-foreground)]">Website:</span>{" "}
                        <a
                          href={pitch.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--admin-accent)] hover:underline"
                        >
                          {pitch.website}
                        </a>
                      </div>
                    )}
                    {pitch.deck_url && (
                      <div className="text-sm">
                        <span className="text-[var(--muted-foreground)]">Deck:</span>{" "}
                        <a
                          href={pitch.deck_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--admin-accent)] hover:underline"
                        >
                          View Deck
                        </a>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)] mb-1">Pitch Summary:</p>
                      <p className="text-sm bg-[var(--admin-muted)] p-3 rounded">
                        {pitch.pitch_summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Investors List */}
      {activeTab === "investors" && (
        <div className="space-y-4">
          {investors.length === 0 ? (
            <div className="bg-white rounded-lg border border-[var(--admin-border)] p-8 text-center text-[var(--muted-foreground)]">
              No investor inquiries yet.
            </div>
          ) : (
            investors.map((investor) => (
              <div
                key={investor.id}
                className="bg-white rounded-lg border border-[var(--admin-border)] overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-[var(--admin-muted)]"
                  onClick={() => setExpanded(expanded === investor.id ? null : investor.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">
                        {investor.first_name} {investor.last_name}
                      </h3>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {investor.organization || "Individual"} • {investor.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
                        {investor.investor_type || "Unknown Type"}
                      </span>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">
                        {new Date(investor.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                {expanded === investor.id && (
                  <div className="px-4 pb-4 border-t border-[var(--admin-border)] pt-4 space-y-3">
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      {investor.phone && (
                        <div>
                          <span className="text-[var(--muted-foreground)]">Phone:</span>{" "}
                          {investor.phone}
                        </div>
                      )}
                      {investor.investment_interest && (
                        <div>
                          <span className="text-[var(--muted-foreground)]">Interest:</span>{" "}
                          {investor.investment_interest}
                        </div>
                      )}
                    </div>
                    {investor.message && (
                      <div>
                        <p className="text-sm text-[var(--muted-foreground)] mb-1">Message:</p>
                        <p className="text-sm bg-[var(--admin-muted)] p-3 rounded">
                          {investor.message}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Contacts List */}
      {activeTab === "contacts" && (
        <div className="space-y-4">
          {contacts.length === 0 ? (
            <div className="bg-white rounded-lg border border-[var(--admin-border)] p-8 text-center text-[var(--muted-foreground)]">
              No contact submissions yet.
            </div>
          ) : (
            contacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-white rounded-lg border border-[var(--admin-border)] overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-[var(--admin-muted)]"
                  onClick={() => setExpanded(expanded === contact.id ? null : contact.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{contact.subject}</h3>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {contact.first_name} {contact.last_name} • {contact.email}
                      </p>
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {new Date(contact.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {expanded === contact.id && (
                  <div className="px-4 pb-4 border-t border-[var(--admin-border)] pt-4">
                    <p className="text-sm text-[var(--muted-foreground)] mb-1">Message:</p>
                    <p className="text-sm bg-[var(--admin-muted)] p-3 rounded whitespace-pre-wrap">
                      {contact.message}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
