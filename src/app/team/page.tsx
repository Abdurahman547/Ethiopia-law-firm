import type { Metadata } from 'next';
import { TeamView } from '@/components/views/TeamView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Team | Ethiopia Law Firm Demo',
  description:
    'Sample attorney profile cards ready for verified team details and portraits.',
  path: '/team',
});

export default function TeamPage() {
  return <TeamView />;
}
