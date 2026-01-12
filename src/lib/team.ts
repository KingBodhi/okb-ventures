import { getDb, TeamMember } from './db';

export function getAllMembers(): TeamMember[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_team_members WHERE active = 1 ORDER BY display_order ASC').all() as TeamMember[];
}

export function getMemberById(id: number): TeamMember | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_team_members WHERE id = ?').get(id) as TeamMember | undefined;
}

export function getMembersByType(type: string): TeamMember[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_team_members WHERE team_type = ? AND active = 1 ORDER BY display_order ASC').all(type) as TeamMember[];
}

export function getLeadership(): TeamMember[] {
  return getMembersByType('leadership');
}

export function getAdvisors(): TeamMember[] {
  return getMembersByType('advisory');
}

export function createMember(data: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>): number {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO okbv_team_members (name, role, bio, photo, linkedin, twitter, email, team_type, display_order, active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.name,
    data.role,
    data.bio || null,
    data.photo || null,
    data.linkedin || null,
    data.twitter || null,
    data.email || null,
    data.team_type || 'leadership',
    data.display_order || 0,
    data.active ?? 1
  );
  return result.lastInsertRowid as number;
}

export function updateMember(id: number, data: Partial<TeamMember>): number {
  const db = getDb();
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  if (data.name !== undefined) { fields.push('name = ?'); values.push(data.name); }
  if (data.role !== undefined) { fields.push('role = ?'); values.push(data.role); }
  if (data.bio !== undefined) { fields.push('bio = ?'); values.push(data.bio); }
  if (data.photo !== undefined) { fields.push('photo = ?'); values.push(data.photo); }
  if (data.linkedin !== undefined) { fields.push('linkedin = ?'); values.push(data.linkedin); }
  if (data.twitter !== undefined) { fields.push('twitter = ?'); values.push(data.twitter); }
  if (data.email !== undefined) { fields.push('email = ?'); values.push(data.email); }
  if (data.team_type !== undefined) { fields.push('team_type = ?'); values.push(data.team_type); }
  if (data.display_order !== undefined) { fields.push('display_order = ?'); values.push(data.display_order); }
  if (data.active !== undefined) { fields.push('active = ?'); values.push(data.active); }

  fields.push('updated_at = CURRENT_TIMESTAMP');
  values.push(id);

  const result = db.prepare(`UPDATE okbv_team_members SET ${fields.join(', ')} WHERE id = ?`).run(...values);
  return result.changes;
}

export function deleteMember(id: number): number {
  const db = getDb();
  const result = db.prepare('DELETE FROM okbv_team_members WHERE id = ?').run(id);
  return result.changes;
}

// Seed data for initial team
const seedTeam: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    name: 'Jessy Artman',
    role: 'Managing Partner',
    bio: 'Founder of the Oklahoma Billionaire Family Office and Managing Partner of OKB Ventures. A visionary entrepreneur committed to building lasting wealth through strategic investments in technology, infrastructure, and community development. Focused on creating opportunities that uplift Oklahoma while making a global impact.',
    photo: '/images/team/jessy.jpg',
    linkedin: 'https://www.linkedin.com/in/jessyartman/',
    twitter: 'https://x.com/oklahomabillion',
    email: 'jessy@okbventures.com',
    team_type: 'leadership',
    display_order: 1,
    active: 1,
  },
];

export function ensureSeedTeam() {
  const db = getDb();
  const count = (db.prepare('SELECT COUNT(*) as count FROM okbv_team_members').get() as { count: number }).count;

  if (count === 0) {
    for (const member of seedTeam) {
      createMember(member);
    }
  }
}
