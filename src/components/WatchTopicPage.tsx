'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useClient } from '@/context/ClientContext';
import { php2shellSummary } from '@/data/php2shell';
import {
  WATCH_CAMPAIGNS,
  WatchAsset,
  WatchStatus,
  campaignHref,
  getWatchCampaign,
  watchCampaignAssets,
} from '@/data/highVisibility';

function statusColor(status: WatchStatus) {
  if (status === 'open') return '#dc2626';
  if (status === 'watching') return '#d97706';
  return '#059669';
}

function statusLabel(status: WatchStatus) {
  if (status === 'open') return 'Open';
  if (status === 'watching') return 'Watching';
  return 'Clear';
}

export default function WatchTopicPage({ slug }: { slug: string }) {
  const campaign = getWatchCampaign(slug);
  const { currentClient } = useClient();
  const [activeKey, setActiveKey] = useState(currentClient.key);
  const [overrides, setOverrides] = useState<Record<string, WatchStatus>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'open' | 'all'>('open');

  if (!campaign) return null;

  if (activeKey !== currentClient.key) {
    setActiveKey(currentClient.key);
    setOverrides({});
    setSelectedId(null);
    setFilter('open');
  }

  const php = php2shellSummary(currentClient.key);
  const assets: WatchAsset[] = campaign.id === 'php2shell'
    ? [{
        id: 'php-inventory',
        name: 'PHP runtime inventory',
        detail: php.open
          ? `${php.open} of ${php.total} connected runtimes are below a fixed release${php.hidden ? `, ${php.hidden} hidden in an image` : ''}.`
          : `All ${php.total} connected runtimes are on a fixed release.`,
        action: 'The runtime list, scan, and upgrade queue stay on this board.',
        status: php.open ? 'open' : 'clear',
      }]
    : watchCampaignAssets(campaign, currentClient.key).map(asset => ({
        ...asset,
        status: overrides[asset.id] ?? asset.status,
      }));

  const visible = assets.filter(asset => filter === 'all' || asset.status !== 'clear');
  const selected = visible.find(asset => asset.id === selectedId) ?? visible[0] ?? assets[0] ?? null;
  const counts = {
    open: assets.filter(asset => asset.status === 'open').length,
    watching: assets.filter(asset => asset.status === 'watching').length,
    clear: assets.filter(asset => asset.status === 'clear').length,
  };

  const markReviewed = (asset: WatchAsset) => {
    if (asset.status === 'clear' || campaign.id === 'php2shell') return;
    setOverrides(prev => ({ ...prev, [asset.id]: 'clear' }));
  };

  return (
    <div className="page-content animate-in" style={{ paddingBottom: '2.5rem' }}>
      <div className="sticky-alert-banner" style={{ borderColor: '#fecaca', background: '#fff7f7' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#dc2626', display: 'inline-block', boxShadow: '0 0 8px #dc2626' }} />
          <div>
            <div style={{ fontWeight: 800, color: '#991b1b', fontSize: '0.9rem' }}>
              {campaign.icon} {campaign.name} — {campaign.headlineScore} {campaign.headlineLabel}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#b91c1c', fontWeight: 600 }}>
              {campaign.window}{campaign.kev ? ' · CISA KEV' : ''} · {currentClient.name}
            </div>
          </div>
        </div>
        <Link
          href="/dashboard/high-visibility"
          style={{
            fontSize: '0.78rem', fontWeight: 800, color: '#9f1239', textDecoration: 'none',
            background: '#fff', border: '1px solid #fecaca', padding: '0.5rem 0.9rem', borderRadius: 8,
          }}
        >
          All topics
        </Link>
      </div>

      <div className="grid-4" style={{ marginBottom: '1.25rem' }}>
        {[
          { label: 'Open assets', value: String(counts.open), hint: 'Needs a fix', color: '#dc2626' },
          { label: 'Watching', value: String(counts.watching), hint: 'In progress', color: '#d97706' },
          { label: 'Clear', value: String(counts.clear), hint: 'Nothing left on this topic', color: '#059669' },
          { label: 'Advisories', value: String(campaign.cves.length), hint: campaign.kev ? 'Includes KEV' : 'Public advisory', color: '#9f1239' },
        ].map(card => (
          <div className="stat-card" key={card.label}>
            <div className="stat-card-accent" style={{ background: card.color }} />
            <div>
              <div className="stat-label">{card.label}</div>
              <div className="stat-value" style={{ color: card.color, fontSize: '1.8rem', marginTop: 4 }}>{card.value}</div>
            </div>
            <div className="stat-delta" style={{ color: card.color, fontWeight: 700 }}>{card.hint}</div>
          </div>
        ))}
      </div>

      <p style={{ margin: '0 0 1rem', fontSize: '0.82rem', color: '#334155', lineHeight: 1.55 }}>{campaign.summary}</p>

      <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
        {campaign.cves.map(cve => (
          <div className="card" key={cve.id} style={{ padding: '1.1rem 1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#dc2626', letterSpacing: '0.04em' }}>{cve.id}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#dc2626', lineHeight: 1 }}>{cve.score}</div>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5, margin: '0.65rem 0 0' }}>{cve.note}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '1rem 1.25rem', marginBottom: '1.25rem' }}>
        <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '0.55rem' }}>What to do</div>
        {campaign.fixes.map(fix => (
          <div key={fix} style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.5, marginBottom: '0.35rem' }}>• {fix}</div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card" style={{ padding: '1rem 1.15rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ fontWeight: 800, color: '#0f172a' }}>{currentClient.name} assets</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {([
                ['open', 'Open'],
                ['all', 'All'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  style={{
                    border: '1px solid #e2e8f0',
                    background: filter === key ? '#0f172a' : '#fff',
                    color: filter === key ? '#fff' : '#475569',
                    borderRadius: 6,
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.25rem 0.5rem',
                    cursor: 'pointer',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {visible.length === 0 && (
              <div style={{ fontSize: '0.8rem', color: '#64748b', padding: '0.75rem 0' }}>Nothing open for {currentClient.name}.</div>
            )}
            {visible.map(asset => (
              <button
                key={asset.id}
                onClick={() => setSelectedId(asset.id)}
                style={{
                  textAlign: 'left',
                  border: selected?.id === asset.id ? '1px solid #9f1239' : '1px solid #e2e8f0',
                  background: selected?.id === asset.id ? '#fff1f2' : '#fff',
                  borderRadius: 10,
                  padding: '0.65rem 0.75rem',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.82rem' }}>{asset.name}</span>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, color: statusColor(asset.status) }}>{statusLabel(asset.status)}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '1rem 1.15rem' }}>
          {selected ? (
            <>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#9f1239' }}>{campaign.name}</div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a', marginTop: 4 }}>{selected.name}</div>
              <div style={{ margin: '0.7rem 0', fontSize: '0.68rem', fontWeight: 800, color: statusColor(selected.status) }}>{statusLabel(selected.status)}</div>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>What we see</div>
              <p style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.5, margin: '0.35rem 0 0.75rem' }}>{selected.detail}</p>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Remediation</div>
              <p style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.5, margin: '0.35rem 0 0.85rem' }}>{selected.action}</p>
              <button
                onClick={() => markReviewed(selected)}
                disabled={selected.status === 'clear' || campaign.id === 'php2shell'}
                style={{
                  background: selected.status === 'clear' ? '#f8fafc' : '#059669',
                  color: selected.status === 'clear' ? '#64748b' : '#fff',
                  border: 'none',
                  borderRadius: 8,
                  padding: '0.5rem 0.85rem',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  cursor: selected.status === 'clear' ? 'default' : 'pointer',
                }}
              >
                {selected.status === 'clear' ? 'Clear' : 'Mark reviewed'}
              </button>
            </>
          ) : (
            <div style={{ color: '#64748b', fontSize: '0.85rem' }}>Select an asset.</div>
          )}
        </div>
      </div>

      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Other topics</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {WATCH_CAMPAIGNS.filter(item => item.id !== campaign.id).map(item => (
          <Link
            key={item.id}
            href={campaignHref(item)}
            style={{
              textDecoration: 'none',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#9f1239',
              background: '#fff',
              border: '1px solid #fecdd3',
              borderRadius: 999,
              padding: '0.35rem 0.7rem',
            }}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
