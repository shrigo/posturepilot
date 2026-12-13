'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ConnectGuide, connectGuides } from '@/data/connectGuides';

const METHOD_STYLE: Record<string, { bg: string; color: string; border: string }> = {
  Upload: { bg: '#f0fdf4', color: '#15803d', border: '#86efac' },
  API: { bg: '#ede9fe', color: '#6d28d9', border: '#c4b5fd' },
  Webhook: { bg: '#fef3c7', color: '#b45309', border: '#fcd34d' },
};

function stageFor(steps: ConnectGuide['steps'], index: number) {
  const upload = steps.findIndex(step => /upload/i.test(step.title));
  const review = steps.findIndex(step => /review/i.test(step.title));
  const report = steps.findIndex(step => /download|report/i.test(step.title));
  if (report >= 0 && index >= report) return 3;
  if (review >= 0 && index >= review) return 2;
  if (upload >= 0 && index >= upload) return 1;
  return 0;
}

export default function ConnectGuideView({ guide }: { guide: ConnectGuide }) {
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  const [logoFailed, setLogoFailed] = useState(false);
  const [category, setCategory] = useState('All');
  const [shownSlug, setShownSlug] = useState(guide.slug);

  if (shownSlug !== guide.slug) {
    setShownSlug(guide.slug);
    setStep(0);
    setVisited([0]);
    setLogoFailed(false);
    setCategory('All');
  }
  const active = guide.steps[step];
  const progress = Math.round(((step + 1) / guide.steps.length) * 100);
  const stage = stageFor(guide.steps, step);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (event.key === 'ArrowRight') setStep(current => Math.min(guide.steps.length - 1, current + 1));
      if (event.key === 'ArrowLeft') setStep(current => Math.max(0, current - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guide.steps.length]);

  useEffect(() => {
    setVisited(current => (current.includes(step) ? current : [...current, step]));
  }, [step]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(connectGuides.map(item => item.category)))],
    [],
  );
  const others = connectGuides.filter(item => item.slug !== guide.slug && (category === 'All' || item.category === category));

  const jumpTo = (index: number) => {
    setStep(Math.max(0, Math.min(guide.steps.length - 1, index)));
  };

  const stages = [
    { label: 'Export', hint: 'From the vendor', index: 0 },
    { label: 'Upload', hint: 'Upload Scans', index: guide.steps.findIndex(item => /upload/i.test(item.title)) },
    { label: 'Findings', hint: 'Severity and hosts', index: guide.steps.findIndex(item => /review/i.test(item.title)) },
    { label: 'Report', hint: 'Executive PDF', index: guide.steps.findIndex(item => /download|report/i.test(item.title)) },
  ];

  return (
    <main style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0.9rem 1.5rem', position: 'sticky', top: 0, zIndex: 5 }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <Link href="/" style={{ fontWeight: 900, color: '#1e2d6e', textDecoration: 'none', letterSpacing: '-0.03em' }}>
            PosturePilot
          </Link>
          <Link href="/#configure" style={{ fontSize: '0.82rem', fontWeight: 800, color: '#4f46e5', textDecoration: 'none' }}>
            ← All sources
          </Link>
        </div>
      </header>

      <div style={{ background: `linear-gradient(180deg, ${guide.color}22, #f8fafc 280px)` }}>
        <article style={{ maxWidth: 1080, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
          <section className="connect-hero" style={{
            background: '#fff',
            borderRadius: 22,
            border: '1px solid #e2e8f0',
            borderTop: `5px solid ${guide.color}`,
            padding: '1.4rem 1.4rem 1.2rem',
            boxShadow: '0 16px 40px rgba(15,23,42,0.05)',
          }}>
            <div style={{ width: 96, height: 96, borderRadius: 18, background: '#fff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              {logoFailed ? (
                <div style={{ width: 72, height: 72, borderRadius: 14, background: `linear-gradient(135deg, ${guide.color}, ${guide.color}cc)`, color: '#fff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {guide.initials}
                </div>
              ) : (
                <img
                  src={guide.logoUrl}
                  alt=""
                  width={guide.logoSize}
                  height={guide.logoSize}
                  style={{ objectFit: 'contain' }}
                  onError={() => setLogoFailed(true)}
                />
              )}
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: guide.color }}>
                {guide.category} · Setup
              </div>
              <h1 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', margin: '0.2rem 0 0.45rem' }}>
                {guide.name}
              </h1>
              <p style={{ margin: '0 0 0.75rem', color: '#334155', lineHeight: 1.5, maxWidth: 720 }}>{guide.summary}</p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {guide.methods.map(method => {
                  const tone = METHOD_STYLE[method];
                  return (
                    <span key={method} style={{ fontSize: '0.72rem', fontWeight: 800, padding: '3px 9px', borderRadius: 99, background: tone.bg, color: tone.color, border: `1px solid ${tone.border}` }}>
                      {method}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="connect-stages" style={{ marginTop: '1rem' }}>
            {stages.map((item, index) => {
              const on = stage === index;
              return (
                <button
                  key={item.label}
                  onClick={() => item.index >= 0 && jumpTo(item.index)}
                  style={{
                    textAlign: 'left',
                    border: on ? `1px solid ${guide.color}` : '1px solid #e2e8f0',
                    background: on ? '#fff' : 'rgba(255,255,255,0.72)',
                    borderRadius: 14,
                    padding: '0.75rem 0.85rem',
                    cursor: 'pointer',
                    boxShadow: on ? `0 8px 20px ${guide.color}22` : 'none',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', fontWeight: 800, color: on ? guide.color : '#94a3b8' }}>0{index + 1}</div>
                  <div style={{ fontWeight: 800, color: '#0f172a', marginTop: 2 }}>{item.label}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{item.hint}</div>
                </button>
              );
            })}
          </div>

          <section className="connect-walk" style={{ marginTop: '1rem' }}>
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 18, padding: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 800, color: '#64748b', marginBottom: 6 }}>
                <span>Setup walk</span>
                <span>{step + 1} / {guide.steps.length}</span>
              </div>
              <div style={{ height: 6, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden', marginBottom: '0.8rem' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: guide.color, borderRadius: 99, transition: 'width 0.25s ease' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {guide.steps.map((item, index) => {
                  const on = index === step;
                  const seen = visited.includes(index);
                  return (
                    <button
                      key={item.title}
                      onClick={() => jumpTo(index)}
                      style={{
                        textAlign: 'left',
                        border: on ? `1px solid ${guide.color}` : '1px solid transparent',
                        background: on ? `${guide.color}12` : 'transparent',
                        borderRadius: 10,
                        padding: '0.55rem 0.55rem',
                        cursor: 'pointer',
                        display: 'flex',
                        gap: '0.55rem',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{
                        width: 22, height: 22, borderRadius: 99, flexShrink: 0,
                        background: on ? guide.color : seen ? '#dcfce7' : '#f1f5f9',
                        color: on ? '#fff' : seen ? '#166534' : '#64748b',
                        fontSize: '0.68rem', fontWeight: 800,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {seen && !on ? '✓' : index + 1}
                      </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 18, padding: '1.25rem 1.35rem', minHeight: 280, display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: guide.color }}>
                Step {step + 1}
              </div>
              <h2 style={{ margin: '0.35rem 0 0.6rem', fontSize: '1.35rem', letterSpacing: '-0.02em' }}>{active.title}</h2>
              <p style={{ margin: 0, color: '#334155', lineHeight: 1.6, fontSize: '0.98rem', flex: 1 }}>{active.body}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.6rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => jumpTo(step - 1)}
                  disabled={step === 0}
                  style={{
                    border: '1px solid #e2e8f0', background: '#fff', color: '#334155',
                    borderRadius: 10, padding: '0.55rem 0.9rem', fontWeight: 800, cursor: step === 0 ? 'default' : 'pointer',
                    opacity: step === 0 ? 0.45 : 1,
                  }}
                >
                  Back
                </button>
                {step < guide.steps.length - 1 ? (
                  <button
                    onClick={() => jumpTo(step + 1)}
                    style={{ border: 'none', background: guide.color, color: '#fff', borderRadius: 10, padding: '0.55rem 1rem', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Next step
                  </button>
                ) : (
                  <Link href="/dashboard/upload" style={{ background: guide.color, color: '#fff', textDecoration: 'none', fontWeight: 800, borderRadius: 10, padding: '0.55rem 1rem' }}>
                    Upload the file
                  </Link>
                )}
              </div>
            </div>
          </section>

          <section className="connect-lower" style={{ marginTop: '1rem' }}>
            <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 18, padding: '1rem 1.1rem' }}>
              <div style={{ fontWeight: 800, color: '#92400e', marginBottom: 6 }}>File this source accepts</div>
              <p style={{ margin: 0, color: '#78350f', lineHeight: 1.55, fontSize: '0.92rem' }}>{guide.fileNote}</p>
            </div>
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 18, padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontWeight: 800 }}>After the file lands</div>
              <Link href="/dashboard/upload" style={{ textDecoration: 'none', fontWeight: 800, color: '#1e2d6e', fontSize: '0.88rem' }}>Upload Scans →</Link>
              <Link href="/dashboard/findings" style={{ textDecoration: 'none', fontWeight: 800, color: '#1e2d6e', fontSize: '0.88rem' }}>Review findings →</Link>
              <a href="/api/reports/executive" style={{ textDecoration: 'none', fontWeight: 800, color: '#1e2d6e', fontSize: '0.88rem' }}>Download executive PDF →</a>
            </div>
          </section>

          <section style={{ marginTop: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Other sources</h2>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {categories.map(item => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    style={{
                      border: '1px solid #e2e8f0',
                      background: category === item ? '#0f172a' : '#fff',
                      color: category === item ? '#fff' : '#475569',
                      borderRadius: 99,
                      padding: '0.28rem 0.65rem',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="connect-others">
              {others.map(item => (
                <Link
                  key={item.slug}
                  href={`/connect/${item.slug}`}
                  style={{
                    textDecoration: 'none',
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderTop: `3px solid ${item.color}`,
                    borderRadius: 14,
                    padding: '0.8rem 0.85rem',
                    color: '#0f172a',
                  }}
                >
                  <div style={{ fontWeight: 800 }}>{item.name}</div>
                  <div style={{ fontSize: '0.72rem', color: item.color, fontWeight: 700, marginTop: 2 }}>{item.category}</div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
      <style>{`
        .connect-hero { display: grid; grid-template-columns: auto 1fr; gap: 1.15rem; align-items: center; }
        .connect-stages { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.7rem; }
        .connect-walk { display: grid; grid-template-columns: 280px 1fr; gap: 1rem; }
        .connect-lower { display: grid; grid-template-columns: 1.3fr 1fr; gap: 1rem; }
        .connect-others { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.7rem; }
        .connect-others a:hover { transform: translateY(-2px); box-shadow: 0 8px 18px rgba(15,23,42,0.06); }
        .connect-others a { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        @media (max-width: 800px) {
          .connect-hero, .connect-walk, .connect-lower, .connect-stages, .connect-others { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
