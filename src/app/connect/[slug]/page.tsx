import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connectGuides, getConnectGuide } from '@/data/connectGuides';

export function generateStaticParams() {
  return connectGuides.map(guide => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getConnectGuide(slug);
  return {
    title: guide ? `${guide.name} setup — PosturePilot` : 'Setup — PosturePilot',
    description: guide?.summary,
  };
}

export default async function ConnectGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getConnectGuide(slug);
  if (!guide) notFound();

  return (
    <main style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a' }}>
      <header style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <Link href="/" style={{ fontWeight: 900, color: '#1e2d6e', textDecoration: 'none', letterSpacing: '-0.03em' }}>
            PosturePilot
          </Link>
          <Link href="/#configure" style={{ fontSize: '0.82rem', fontWeight: 700, color: '#4f46e5', textDecoration: 'none' }}>
            ← All sources
          </Link>
        </div>
      </header>

      <article style={{ maxWidth: 860, margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: guide.color }}>
          {guide.category} · Setup
        </div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900, letterSpacing: '-0.03em', margin: '0.4rem 0 0.75rem' }}>
          {guide.name}
        </h1>
        <p style={{ fontSize: '1.02rem', lineHeight: 1.55, color: '#334155', marginTop: 0 }}>{guide.summary}</p>

        <ol style={{ listStyle: 'none', padding: 0, margin: '1.75rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {guide.steps.map((step, index) => (
            <li key={step.title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '1rem 1.1rem', display: 'flex', gap: '0.9rem' }}>
              <span style={{ width: 28, height: 28, borderRadius: 99, background: '#eef2ff', color: '#3730a3', fontWeight: 800, fontSize: '0.82rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {index + 1}
              </span>
              <div>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>{step.title}</div>
                <div style={{ fontSize: '0.92rem', lineHeight: 1.5, color: '#475569' }}>{step.body}</div>
              </div>
            </li>
          ))}
        </ol>

        <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 14, padding: '0.9rem 1rem', fontSize: '0.88rem', lineHeight: 1.5, color: '#78350f' }}>
          <strong>File this source accepts. </strong>{guide.fileNote}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.25rem' }}>
          <Link href="/dashboard/upload" style={{ background: '#4f46e5', color: '#fff', textDecoration: 'none', fontWeight: 800, fontSize: '0.85rem', borderRadius: 8, padding: '0.55rem 0.9rem' }}>
            Upload the file
          </Link>
          <Link href="/dashboard/findings" style={{ background: '#fff', color: '#1e293b', textDecoration: 'none', fontWeight: 800, fontSize: '0.85rem', borderRadius: 8, padding: '0.55rem 0.9rem', border: '1px solid #e2e8f0' }}>
            Review findings
          </Link>
          <a href="/api/reports/executive" style={{ background: '#fff', color: '#1e293b', textDecoration: 'none', fontWeight: 800, fontSize: '0.85rem', borderRadius: 8, padding: '0.55rem 0.9rem', border: '1px solid #e2e8f0' }}>
            Download executive PDF
          </a>
        </div>

        <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: '2.25rem 0 0.75rem' }}>Other sources</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {connectGuides.filter(item => item.slug !== guide.slug).map(item => (
            <Link key={item.slug} href={`/connect/${item.slug}`} style={{ textDecoration: 'none', fontSize: '0.78rem', fontWeight: 700, color: '#334155', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 99, padding: '0.35rem 0.7rem' }}>
              {item.name}
            </Link>
          ))}
        </div>
      </article>
    </main>
  );
}
