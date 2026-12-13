'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useClient } from '@/context/ClientContext';
import { php2shellSummary } from '@/data/php2shell';
import {
  WATCH_CAMPAIGNS,
  WatchCampaign,
  campaignHref,
  highVisibilitySummary,
  watchCampaignAssets,
} from '@/data/highVisibility';

type FilterKey = 'open' | 'kev' | 'all';

export default function HighVisibilityPage() {
  const { currentClient } = useClient();
  const [filter, setFilter] = useState<FilterKey>('open');
  const php = php2shellSummary(currentClient.key);
  const summary = highVisibilitySummary(currentClient.key);

  const isOpen = (campaign: WatchCampaign) => {
    if (campaign.id === 'php2shell') return php.open > 0;
    return watchCampaignAssets(campaign, currentClient.key).some(asset => asset.status !== 'clear');
  };

  const visible = WATCH_CAMPAIGNS.filter(campaign => {
    if (filter === 'kev') return campaign.kev;
    if (filter === 'open') return isOpen(campaign);
    return true;
  });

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
              Each topic opens its own board · {currentClient.name}
            </div>
          </div>
        </div>
      </div>

      <p style={{ margin: '0 0 1rem', fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
        Scores, dates, and CVE ids follow the public advisories. Asset rows are this tenant’s watch inventory. Open a topic for the advisories, the fix, and the assets.
      </p>

      <div className="grid-4" style={{ marginBottom: '1.25rem' }}>
        {[
          { label: 'Open topics', value: String(summary.open), hint: `${WATCH_CAMPAIGNS.length} on the watch`, color: '#dc2626' },
          { label: 'On KEV', value: String(WATCH_CAMPAIGNS.filter(campaign => campaign.kev).length), hint: 'Known exploited', color: '#9f1239' },
          { label: 'CVSS 9 or higher', value: String(WATCH_CAMPAIGNS.filter(campaign => (campaign.scoreValue ?? 0) >= 9).length), hint: 'Scored 9+', color: '#b45309' },
          { label: 'PHP runtimes open', value: String(php.open), hint: 'On the PHP2Shell board', color: '#9a3412' },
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

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div style={{ fontWeight: 800, color: '#0f172a' }}>Topics</div>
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem' }}>
        {visible.map(campaign => {
          const open = isOpen(campaign);
          return (
            <Link
              key={campaign.id}
              href={campaignHref(campaign)}
              style={{
                textDecoration: 'none',
                background: '#fff',
                border: '1px solid #fecdd3',
                borderRadius: 14,
                padding: '1.05rem 1.15rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '1rem' }}>{campaign.icon} {campaign.name}</div>
                <div style={{ fontWeight: 900, color: '#9f1239', fontSize: '1.15rem' }}>{campaign.headlineScore}</div>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                {campaign.window}{campaign.kev ? ' · KEV' : ''}{open ? ' · open here' : ' · clear here'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.45 }}>{campaign.summary}</div>
              <div style={{ marginTop: '0.35rem', fontSize: '0.78rem', fontWeight: 800, color: '#9f1239' }}>Open page →</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
