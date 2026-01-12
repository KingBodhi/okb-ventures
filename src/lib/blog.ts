import { getDb, BlogPost } from './db';

export function getAllPosts(): BlogPost[] {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_blog_posts ORDER BY date DESC').all() as BlogPost[];
}

export function getPublishedPosts(): BlogPost[] {
  const db = getDb();
  return db.prepare("SELECT * FROM okbv_blog_posts WHERE status = 'published' ORDER BY date DESC").all() as BlogPost[];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_blog_posts WHERE slug = ?').get(slug) as BlogPost | undefined;
}

export function getPostById(id: number): BlogPost | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM okbv_blog_posts WHERE id = ?').get(id) as BlogPost | undefined;
}

export function getPostsByCategory(category: string): BlogPost[] {
  const db = getDb();
  return db.prepare("SELECT * FROM okbv_blog_posts WHERE category = ? AND status = 'published' ORDER BY date DESC").all(category) as BlogPost[];
}

export function createPost(data: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>): number {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO okbv_blog_posts (title, slug, date, subtitle, image, content, category, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.title,
    data.slug,
    data.date,
    data.subtitle || null,
    data.image || null,
    data.content || null,
    data.category || 'news',
    data.status || 'draft'
  );
  return result.lastInsertRowid as number;
}

export function updatePost(id: number, data: Partial<BlogPost>): number {
  const db = getDb();
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  if (data.title !== undefined) { fields.push('title = ?'); values.push(data.title); }
  if (data.slug !== undefined) { fields.push('slug = ?'); values.push(data.slug); }
  if (data.date !== undefined) { fields.push('date = ?'); values.push(data.date); }
  if (data.subtitle !== undefined) { fields.push('subtitle = ?'); values.push(data.subtitle); }
  if (data.image !== undefined) { fields.push('image = ?'); values.push(data.image); }
  if (data.content !== undefined) { fields.push('content = ?'); values.push(data.content); }
  if (data.category !== undefined) { fields.push('category = ?'); values.push(data.category); }
  if (data.status !== undefined) { fields.push('status = ?'); values.push(data.status); }

  fields.push('updated_at = CURRENT_TIMESTAMP');
  values.push(id);

  const result = db.prepare(`UPDATE okbv_blog_posts SET ${fields.join(', ')} WHERE id = ?`).run(...values);
  return result.changes;
}

export function deletePost(id: number): number {
  const db = getDb();
  const result = db.prepare('DELETE FROM okbv_blog_posts WHERE id = ?').run(id);
  return result.changes;
}

// Seed data for initial blog posts
const seedPosts: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    title: 'Introducing OKB Ventures',
    slug: 'introducing-okb-ventures',
    date: '2026-01-12',
    subtitle: 'A new chapter in venture capital for Oklahoma and beyond',
    image: '/images/blog/launch.jpg',
    content: `
We are thrilled to announce the launch of OKB Ventures, a multi-stage venture fund dedicated to investing in transformative companies that create lasting impact.

## Our Mission

OKB Ventures was founded with a singular vision: to build tomorrow's legacy by investing in exceptional founders and breakthrough technologies. As an extension of the Oklahoma Billionaire Family Office, we bring a long-term perspective to venture capital.

## What Sets Us Apart

**Patient Capital**: We're not driven by typical VC fund cycles. Our family office backing allows us to be true partners in your journey.

**Oklahoma Focus**: While we invest globally, we have a special focus on opportunities that benefit Oklahoma and its communities.

**Operational Support**: Our portfolio companies gain access to the broader OKB ecosystem, including PowerClub Global's marketing expertise and our network of operating companies.

## Investment Thesis

We invest across multiple stages, from pre-seed to growth, in companies building:

- **Technology Infrastructure**: The foundational layers that power the digital economy
- **Privacy & Security**: Solutions that protect individual sovereignty in an increasingly connected world
- **Community Impact**: Ventures that create economic opportunity, particularly in underserved regions

## For Founders

If you're building something transformative and want a partner who thinks in decades rather than quarters, we'd love to hear from you.

[Submit Your Pitch →](/contact)

## For Investors

Qualified investors interested in participating in our fund are invited to reach out for more information.

[Investor Inquiries →](/contact)

---

The future is being built today. Let's build it together.

*— Jessy Artman, Managing Partner*
    `.trim(),
    category: 'announcements',
    status: 'published',
  },
];

export function ensureSeedPosts() {
  const db = getDb();
  const count = (db.prepare('SELECT COUNT(*) as count FROM okbv_blog_posts').get() as { count: number }).count;

  if (count === 0) {
    for (const post of seedPosts) {
      createPost(post);
    }
  }
}
