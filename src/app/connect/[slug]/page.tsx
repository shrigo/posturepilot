import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ConnectGuideView from '@/components/ConnectGuideView';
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
  return <ConnectGuideView guide={guide} />;
}
