import type { Metadata } from 'next';
import { ArticlesView } from '@/components/views/ArticlesView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Legal Articles | Ethiopia Law Firm Demo',
  description:
    'Short educational sample legal articles with search and category filtering.',
  path: '/articles',
});

export default function ArticlesPage() {
  return <ArticlesView />;
}
