import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ethiopia Law Firm Demo | East Oromia, Ethiopia',
  description:
    'Interactive law firm website demo by LaLi Digital Service supporting English, Afaan Oromo, and Amharic with live brand name and logo preview.',
  path: '/',
});

export default function HomePage() {
  return <HomeView />;
}
