import { getDb, InvestorInquiry, FounderPitch, ContactSubmission } from './db';

// Investor Inquiries
export function saveInvestorInquiry(data: Omit<InvestorInquiry, 'id' | 'created_at'>): number {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO okbv_investor_inquiries (first_name, last_name, email, phone, organization, investor_type, investment_interest, message)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.first_name || null,
    data.last_name || null,
    data.email,
    data.phone || null,
    data.organization || null,
    data.investor_type || null,
    data.investment_interest || null,
    data.message || null
  );
  return result.lastInsertRowid as number;
}

export function getRecentInvestorInquiries(limit = 10): InvestorInquiry[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_investor_inquiries ORDER BY created_at DESC LIMIT ?').all(limit) as InvestorInquiry[];
}

export function getAllInvestorInquiries(): InvestorInquiry[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_investor_inquiries ORDER BY created_at DESC').all() as InvestorInquiry[];
}

// Founder Pitches
export function saveFounderPitch(data: Omit<FounderPitch, 'id' | 'created_at'>): number {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO okbv_founder_pitches (first_name, last_name, email, company_name, website, stage, sector, location, funding_amount, pitch_summary, deck_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.first_name || null,
    data.last_name || null,
    data.email,
    data.company_name,
    data.website || null,
    data.stage || null,
    data.sector || null,
    data.location || null,
    data.funding_amount || null,
    data.pitch_summary,
    data.deck_url || null
  );
  return result.lastInsertRowid as number;
}

export function getRecentFounderPitches(limit = 10): FounderPitch[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_founder_pitches ORDER BY created_at DESC LIMIT ?').all(limit) as FounderPitch[];
}

export function getAllFounderPitches(): FounderPitch[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_founder_pitches ORDER BY created_at DESC').all() as FounderPitch[];
}

// Contact Submissions
export function saveContactSubmission(data: Omit<ContactSubmission, 'id' | 'created_at'>): number {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO okbv_contact_submissions (first_name, last_name, email, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    data.first_name || null,
    data.last_name || null,
    data.email,
    data.subject,
    data.message
  );
  return result.lastInsertRowid as number;
}

export function getRecentContacts(limit = 10): ContactSubmission[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_contact_submissions ORDER BY created_at DESC LIMIT ?').all(limit) as ContactSubmission[];
}

export function getAllContacts(): ContactSubmission[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_contact_submissions ORDER BY created_at DESC').all() as ContactSubmission[];
}

// Stats for dashboard
export function getSubmissionStats() {
  const db = getDb();
  const investorCount = (db.prepare('SELECT COUNT(*) as count FROM okbv_investor_inquiries').get() as { count: number }).count;
  const pitchCount = (db.prepare('SELECT COUNT(*) as count FROM okbv_founder_pitches').get() as { count: number }).count;
  const contactCount = (db.prepare('SELECT COUNT(*) as count FROM okbv_contact_submissions').get() as { count: number }).count;

  return {
    investors: investorCount,
    pitches: pitchCount,
    contacts: contactCount,
    total: investorCount + pitchCount + contactCount,
  };
}
