import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import WatchTopicPage from '@/components/WatchTopicPage';
import { WATCH_CAMPAIGNS, getWatchCampaign } from '@/data/highVisibility';

export function generateStaticParams() {
  return WATCH_CAMPAIGNS.filter(campaign => campaign.id !== 'php2shell').map(campaign => ({ slug: campaign.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getWatchCampaign(slug);
  return {
    title: campaign ? `${campaign.name} — High Visibility` : 'High Visibility',
    description: campaign?.summary,
  };
}

export default async function HighVisibilityTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === 'php2shell') redirect('/dashboard/php2shell');
  const campaign = getWatchCampaign(slug);
  if (!campaign) notFound();
  return <WatchTopicPage slug={slug} />;
}
