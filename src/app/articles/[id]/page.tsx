import type { Metadata } from 'next';
import { ArticleDetailView } from '@/components/views/ArticleDetailView';
import { enTranslations } from '@/lib/i18n-en';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return enTranslations.articles.items.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = enTranslations.articles.items.find((item) => item.id === id);

  return buildPageMetadata({
    title: article
      ? `${article.titlePlaceholder} | Ethiopia Law Firm Demo`
      : 'Legal Article | Ethiopia Law Firm Demo',
    description:
      article?.summaryPlaceholder ??
      'Sample legal article template created for website demonstration.',
    path: `/articles/${id}`,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ArticleDetailView articleId={id} />;
}
