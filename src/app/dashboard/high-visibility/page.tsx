'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useClient } from '@/context/ClientContext';
import { php2shellSummary } from '@/data/php2shell';
import {
  WATCH_CAMPAIGNS,
  WatchAsset,
  WatchCampaign,
  WatchStatus,
  watchCampaignAssets,
} from '@/data/highVisibility';

type FilterKey = 'open' | 'kev' | 'all';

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

export default function HighVisibilityPage() {
  const { currentClient } = useClient();
  const [activeKey, setActiveKey] = useState(currentClient.key);
  const [selectedId, setSelectedId] = useState('php2shell');
  const [filter, setFilter] = useState<FilterKey>('open');
  const [overrides, setOverrides] = useState<Record<string, WatchStatus>>({});

  if (activeKey !== currentClient.key) {
    setActiveKey(currentClient.key);
    setSelectedId('php2shell');
    setFilter('open');
    setOverrides({});
  }

  const php = php2shellSummary(currentClient.key);

  const rowsFor = (campaign: WatchCampaign): WatchAsset[] => {
    if (campaign.id === 'php2shell') {
      return [
        {
          id: 'php-inventory',
          name: 'PHP runtime inventory',
          detail: php.open
            ? `${php.open} of ${php.total} connected runtimes are below a fixed release${php.hidden ? `, ${php.hidden} hidden in an image` : ''}.`
            : `All ${php.total} connected runtimes are on a fixed release.`,
          action: 'Open the PHP2Shell board for the runtime list, the scan, and the upgrade queue.',
          status: php.open ? 'open' : 'clear',
        },
      ];
    }
    return watchCampaignAssets(campaign, currentClient.key).map(asset => ({
      ...asset,
      status: overrides[asset.id] ?? asset.status,
    }));
  };

  const campaignOpen = (campaign: WatchCampaign) => rowsFor(campaign).some(row => row.status !== 'clear');

  const visible = WATCH_CAMPAIGNS.filter(campaign => {
    if (filter === 'kev') return campaign.kev;
    if (filter === 'open') return campaignOpen(campaign);
    return true;
  });

  const selected = visible.find(campaign => campaign.id === selectedId) ?? visible[0] ?? null;
  const selectedRows = selected ? rowsFor(selected) : [];

  const counts = useMemo(() => {
    const openCampaigns = WATCH_CAMPAIGNS.filter(campaignOpen);
    const kevOpen = openCampaigns.filter(campaign => campaign.kev).length;
    const critical = openCampaigns.filter(campaign => (campaign.scoreValue ?? 0) >= 9).length;
    const reviewed = Object.values(overrides).filter(status => status === 'clear').length;
    return {
      open: openCampaigns.length,
      kevOpen,
      critical,
      reviewed,
    };
  }, [currentClient.key, overrides, php.open]);

  const markReviewed = (asset: WatchAsset) => {
    if (asset.id === 'php-inventory' || asset.status === 'clear') return;
    setOverrides(prev => ({ ...prev, [asset.id]: 'clear' }));
  };

  return (
    <div className="page-content animate-in" style={{ paddingBottom: '2.5rem' }}>
      <div className="sticky-alert-banner" style={{ borderColor: '#fecaca', background: '#fff7f7' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#dc2626', display: 'inline-block', boxShadow: '0 0 8px #dc2626' }} />
          <div>
            <div style={{ fontWeight: 800, color: '#991b1b', fontSize: '0.9rem' }}>
              High visibility · October through December 12, 2026
            </div>
            <div style={{ fontSize: '0.75rem', color: '#b91c1c', fontWeight: 600 }}>
              PHP2Shell, Git, Oracle, Fortinet, Microsoft 365, and rogue AI agents in banking apps · {currentClient.name}
            </div>
          </div>
        </div>
        <Link
          href="/dashboard/php2shell"
          style={{
            fontSize: '0.78rem', fontWeight: 800, color: '#fff', textDecoration: 'none',
            background: 'linear-gradient(135deg, #9f1239, #b45309)',
            padding: '0.5rem 1.1rem', borderRadius: 8,
          }}
        >
          Open PHP2Shell
        </Link>
      </div>

      <p style={{ margin: '0 0 1rem', fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
        Scores, dates, and CVE ids follow the public advisories. Asset rows are this tenant’s watch inventory. Mark reviewed updates this session only. PHP runtimes stay on the PHP2Shell board.
      </p>

      <div className="grid-4" style={{ marginBottom: '1.25rem' }}>
        {[
          { label: 'Open campaigns', value: String(counts.open), hint: `${WATCH_CAMPAIGNS.length} on the watch`, color: '#dc2626' },
          { label: 'KEV still open', value: String(counts.kevOpen), hint: 'Known exploited', color: '#9f1239' },
          { label: 'CVSS 9 or higher', value: String(counts.critical), hint: 'Open and scored 9+', color: '#b45309' },
          { label: 'Marked reviewed', value: String(counts.reviewed), hint: 'This session', color: '#059669' },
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

      <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card" style={{ padding: '1rem 1.15rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ fontWeight: 800, color: '#0f172a' }}>Campaigns</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {([
                ['open', 'Open'],
                ['kev', 'KEV'],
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
              <div style={{ fontSize: '0.8rem', color: '#64748b', padding: '0.75rem 0' }}>Nothing in this filter for {currentClient.name}.</div>
            )}
            {visible.map(campaign => {
              const open = campaignOpen(campaign);
              return (
                <button
                  key={campaign.id}
                  onClick={() => setSelectedId(campaign.id)}
                  style={{
                    textAlign: 'left',
                    border: selected?.id === campaign.id ? '1px solid #9f1239' : '1px solid #e2e8f0',
                    background: selected?.id === campaign.id ? '#fff1f2' : '#fff',
                    borderRadius: 10,
                    padding: '0.7rem 0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.85rem' }}>{campaign.icon} {campaign.name}</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 900, color: open ? '#dc2626' : '#059669' }}>{campaign.headlineScore}</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 3 }}>
                    {campaign.window}
                    {campaign.kev ? ' · KEV' : ''}
                    {open ? ' · open here' : ' · clear here'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="card" style={{ padding: '1rem 1.15rem' }}>
          {selected ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#9f1239', letterSpacing: '0.04em' }}>
                    {selected.kev ? 'KEV' : 'ADVISORY'} · {selected.window}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#0f172a', marginTop: 4 }}>{selected.icon} {selected.name}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#9f1239', lineHeight: 1 }}>{selected.headlineScore}</div>
                  <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94a3b8', maxWidth: 140 }}>{selected.headlineLabel}</div>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.5, margin: '0.75rem 0' }}>{selected.summary}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.85rem' }}>
                {selected.cves.map(cve => (
                  <div key={cve.id} style={{ fontSize: '0.75rem', color: '#475569', lineHeight: 1.4 }}>
                    <span style={{ fontWeight: 800, color: '#0f172a' }}>{cve.id}</span>
                    <span style={{ fontWeight: 800, color: '#9f1239' }}> · {cve.score}</span>
                    {' — '}{cve.note}
                  </div>
                ))}
              </div>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: 4 }}>What to do</div>
              {selected.fixes.map(fix => (
                <div key={fix} style={{ fontSize: '0.78rem', color: '#334155', lineHeight: 1.45, marginBottom: '0.35rem' }}>• {fix}</div>
              ))}
              {selected.href && (
                <Link href={selected.href} style={{ display: 'inline-block', marginTop: '0.7rem', fontSize: '0.78rem', fontWeight: 800, color: '#9f1239' }}>
                  Open the PHP2Shell board →
                </Link>
              )}
            </>
          ) : (
            <div style={{ color: '#64748b', fontSize: '0.85rem' }}>No campaign in this filter.</div>
          )}
        </div>
      </div>

      {selected && (
        <div className="card" style={{ padding: '1rem 1.15rem' }}>
          <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>
            {currentClient.name} · {selected.name}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {selectedRows.map(asset => (
              <div key={asset.id} style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: '0.75rem 0.85rem', display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.85rem' }}>{asset.name}</span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: statusColor(asset.status) }}>{statusLabel(asset.status)}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: 4, lineHeight: 1.45 }}>{asset.detail}</div>
                  <div style={{ fontSize: '0.78rem', color: '#0f172a', marginTop: 4, lineHeight: 1.45 }}>{asset.action}</div>
                </div>
                {asset.id === 'php-inventory' ? (
                  <Link href="/dashboard/php2shell" style={{ flexShrink: 0, fontSize: '0.72rem', fontWeight: 800, color: '#9a3412', textDecoration: 'none', border: '1px solid #fdba74', borderRadius: 8, padding: '0.4rem 0.7rem' }}>
                    Open board
                  </Link>
                ) : (
                  <button
                    onClick={() => markReviewed(asset)}
                    disabled={asset.status === 'clear'}
                    style={{
                      flexShrink: 0,
                      background: asset.status === 'clear' ? '#f8fafc' : '#059669',
                      color: asset.status === 'clear' ? '#64748b' : '#fff',
                      border: 'none',
                      borderRadius: 8,
                      padding: '0.45rem 0.75rem',
                      fontWeight: 800,
                      fontSize: '0.72rem',
                      cursor: asset.status === 'clear' ? 'default' : 'pointer',
                    }}
                  >
                    {asset.status === 'clear' ? 'Clear' : 'Mark reviewed'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
