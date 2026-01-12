import { getDb, PortfolioCompany } from './db';

export function getAllCompanies(): PortfolioCompany[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_portfolio_companies ORDER BY display_order ASC, created_at DESC').all() as PortfolioCompany[];
}

export function getCompanyBySlug(slug: string): PortfolioCompany | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_portfolio_companies WHERE slug = ?').get(slug) as PortfolioCompany | undefined;
}

export function getCompanyById(id: number): PortfolioCompany | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_portfolio_companies WHERE id = ?').get(id) as PortfolioCompany | undefined;
}

export function getFeaturedCompanies(): PortfolioCompany[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_portfolio_companies WHERE featured = 1 ORDER BY display_order ASC').all() as PortfolioCompany[];
}

export function getCompaniesByCategory(category: string): PortfolioCompany[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_portfolio_companies WHERE category = ? ORDER BY display_order ASC').all(category) as PortfolioCompany[];
}

export function getCompaniesByStatus(status: string): PortfolioCompany[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_portfolio_companies WHERE status = ? ORDER BY display_order ASC').all(status) as PortfolioCompany[];
}

export function createCompany(data: Omit<PortfolioCompany, 'id' | 'created_at' | 'updated_at'>): number {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO okbv_portfolio_companies (name, slug, logo, tagline, description, website, category, sector, status, stage, investment_date, exit_date, founded_year, headquarters, featured, display_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.name,
    data.slug,
    data.logo || null,
    data.tagline || null,
    data.description || null,
    data.website || null,
    data.category,
    data.sector || null,
    data.status || 'active',
    data.stage || null,
    data.investment_date || null,
    data.exit_date || null,
    data.founded_year || null,
    data.headquarters || null,
    data.featured || 0,
    data.display_order || 0
  );
  return result.lastInsertRowid as number;
}

export function updateCompany(id: number, data: Partial<PortfolioCompany>): number {
  const db = getDb();
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  if (data.name !== undefined) { fields.push('name = ?'); values.push(data.name); }
  if (data.slug !== undefined) { fields.push('slug = ?'); values.push(data.slug); }
  if (data.logo !== undefined) { fields.push('logo = ?'); values.push(data.logo); }
  if (data.tagline !== undefined) { fields.push('tagline = ?'); values.push(data.tagline); }
  if (data.description !== undefined) { fields.push('description = ?'); values.push(data.description); }
  if (data.website !== undefined) { fields.push('website = ?'); values.push(data.website); }
  if (data.category !== undefined) { fields.push('category = ?'); values.push(data.category); }
  if (data.sector !== undefined) { fields.push('sector = ?'); values.push(data.sector); }
  if (data.status !== undefined) { fields.push('status = ?'); values.push(data.status); }
  if (data.stage !== undefined) { fields.push('stage = ?'); values.push(data.stage); }
  if (data.investment_date !== undefined) { fields.push('investment_date = ?'); values.push(data.investment_date); }
  if (data.exit_date !== undefined) { fields.push('exit_date = ?'); values.push(data.exit_date); }
  if (data.founded_year !== undefined) { fields.push('founded_year = ?'); values.push(data.founded_year ?? null); }
  if (data.headquarters !== undefined) { fields.push('headquarters = ?'); values.push(data.headquarters); }
  if (data.featured !== undefined) { fields.push('featured = ?'); values.push(data.featured); }
  if (data.display_order !== undefined) { fields.push('display_order = ?'); values.push(data.display_order); }

  fields.push('updated_at = CURRENT_TIMESTAMP');
  values.push(id);

  const result = db.prepare(`UPDATE okbv_portfolio_companies SET ${fields.join(', ')} WHERE id = ?`).run(...values);
  return result.changes;
}

export function deleteCompany(id: number): number {
  const db = getDb();
  const result = db.prepare('DELETE FROM okbv_portfolio_companies WHERE id = ?').run(id);
  return result.changes;
}

// Seed data for initial portfolio
const seedPortfolio: Omit<PortfolioCompany, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    name: 'Alpha Protocol',
    slug: 'alpha-protocol',
    tagline: 'Where the Web Begins',
    description: 'Building the decentralized infrastructure for a free and open internet. Alpha Protocol is developing next-generation network protocols that prioritize privacy, security, and user sovereignty.',
    website: 'https://alphaprotocol.network',
    category: 'own_ventures',
    sector: 'Decentralized Infrastructure',
    status: 'active',
    stage: 'Seed',
    featured: 1,
    display_order: 1,
  },
  {
    name: 'Omega Wireless',
    slug: 'omega-wireless',
    tagline: 'Privacy Without Compromise',
    description: 'Privacy-focused hardware for sovereign individuals. Developing mesh networking devices and secure communication hardware for those who value digital freedom.',
    website: 'https://omegawireless.xyz',
    category: 'own_ventures',
    sector: 'Privacy Hardware',
    status: 'active',
    stage: 'Seed',
    featured: 1,
    display_order: 2,
  },
  {
    name: 'Spectrum Galactic',
    slug: 'spectrum-galactic',
    tagline: 'Beyond the Horizon',
    description: 'Aerospace technology company focused on developing next-generation satellite and space communication systems.',
    category: 'own_ventures',
    sector: 'Aerospace',
    status: 'building',
    stage: 'Pre-seed',
    featured: 0,
    display_order: 3,
  },
  {
    name: 'Pythia AI',
    slug: 'pythia-ai',
    tagline: 'Intelligence Amplified',
    description: 'Advanced artificial intelligence systems designed to augment human decision-making while preserving privacy and agency.',
    category: 'own_ventures',
    sector: 'Artificial Intelligence',
    status: 'building',
    stage: 'Pre-seed',
    featured: 0,
    display_order: 4,
  },
  {
    name: 'Wahzhazhe Industries',
    slug: 'wahzhazhe-industries',
    tagline: 'Built in Oklahoma',
    description: 'Manufacturing company bringing high-quality production back to Oklahoma, creating jobs and strengthening the local economy on Osage Nation land.',
    category: 'own_ventures',
    sector: 'Manufacturing',
    status: 'building',
    stage: 'Pre-seed',
    headquarters: 'Osage County, Oklahoma',
    featured: 0,
    display_order: 5,
  },
  {
    name: 'Mahⁿshee Estates',
    slug: 'mahnsee-estates',
    tagline: 'Legacy Properties',
    description: 'Real estate development focused on sustainable, community-oriented projects in Oklahoma that honor the land and its history.',
    category: 'own_ventures',
    sector: 'Real Estate',
    status: 'building',
    stage: 'Pre-seed',
    headquarters: 'Oklahoma',
    featured: 0,
    display_order: 6,
  },
];

export function ensureSeedPortfolio() {
  const db = getDb();
  const count = (db.prepare('SELECT COUNT(*) as count FROM okbv_portfolio_companies').get() as { count: number }).count;

  if (count === 0) {
    for (const company of seedPortfolio) {
      createCompany(company);
    }
  }
}
