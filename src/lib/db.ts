import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

let db: Database.Database | null = null;

const DATA_FILE = 'okb-ventures.db';

const createStatements = `
CREATE TABLE IF NOT EXISTS okbv_admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS okbv_admin_sessions (
  token TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,
  FOREIGN KEY (admin_id) REFERENCES okbv_admin_users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS okbv_portfolio_companies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  logo TEXT,
  tagline TEXT,
  description TEXT,
  website TEXT,
  category TEXT NOT NULL,
  sector TEXT,
  status TEXT DEFAULT 'active',
  stage TEXT,
  investment_date TEXT,
  exit_date TEXT,
  founded_year INTEGER,
  headquarters TEXT,
  featured INTEGER DEFAULT 0,
  display_order INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS okbv_team_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  photo TEXT,
  linkedin TEXT,
  twitter TEXT,
  email TEXT,
  team_type TEXT DEFAULT 'leadership',
  display_order INTEGER DEFAULT 0,
  active INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS okbv_blog_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  date TEXT NOT NULL,
  subtitle TEXT,
  image TEXT,
  content TEXT,
  category TEXT DEFAULT 'news',
  status TEXT DEFAULT 'draft',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS okbv_investor_inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT,
  last_name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT,
  investor_type TEXT,
  investment_interest TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS okbv_founder_pitches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT,
  last_name TEXT,
  email TEXT NOT NULL,
  company_name TEXT NOT NULL,
  website TEXT,
  stage TEXT,
  sector TEXT,
  location TEXT,
  funding_amount TEXT,
  pitch_summary TEXT NOT NULL,
  deck_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS okbv_contact_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT,
  last_name TEXT,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function getDb() {
  if (db) return db;

  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  const dataDir = isServerless ? '/tmp' : path.join(process.cwd(), 'data');
  ensureDir(dataDir);
  const dbPath = path.join(dataDir, DATA_FILE);

  db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.exec(createStatements);
  return db;
}

// Types
export type PortfolioCompany = {
  id?: number;
  name: string;
  slug: string;
  logo?: string;
  logo_url?: string;
  tagline?: string;
  description?: string;
  website?: string;
  category: string;
  sector?: string;
  status?: string;
  stage?: string;
  investment_date?: string;
  exit_date?: string;
  founded_year?: number | null;
  headquarters?: string;
  location?: string;
  featured?: number;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
};

export type TeamMember = {
  id?: number;
  name: string;
  role?: string;
  title?: string;
  bio?: string;
  photo?: string;
  photo_url?: string;
  linkedin?: string;
  linkedin_url?: string;
  twitter?: string;
  twitter_url?: string;
  email?: string;
  team_type?: string;
  type?: string;
  display_order?: number;
  order_index?: number;
  active?: number;
  created_at?: string;
  updated_at?: string;
};

export type BlogPost = {
  id?: number;
  title: string;
  slug: string;
  date: string;
  subtitle?: string;
  image?: string;
  content?: string;
  category?: string;
  status?: 'draft' | 'published';
  created_at?: string;
  updated_at?: string;
};

export type InvestorInquiry = {
  id?: number;
  first_name?: string;
  last_name?: string;
  email: string;
  phone?: string;
  organization?: string;
  investor_type?: string;
  investment_interest?: string;
  message?: string;
  created_at?: string;
};

export type FounderPitch = {
  id?: number;
  first_name?: string;
  last_name?: string;
  email: string;
  company_name: string;
  website?: string;
  stage?: string;
  sector?: string;
  location?: string;
  funding_amount?: string;
  pitch_summary: string;
  deck_url?: string;
  created_at?: string;
};

export type ContactSubmission = {
  id?: number;
  first_name?: string;
  last_name?: string;
  email: string;
  subject: string;
  message: string;
  created_at?: string;
};
