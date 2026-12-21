import type { Metadata } from 'next';
import { AboutView } from '@/components/views/AboutView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About | Ethiopia Law Firm Demo',
  description:
    'Sample law firm profile, mission, and values template for lawyers across East Oromia and Ethiopia.',
  path: '/about',
});

export default function AboutPage() {
  return <AboutView />;
}
