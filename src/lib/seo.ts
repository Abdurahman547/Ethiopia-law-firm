import type { Metadata } from 'next';

const baseUrl = process.env.APP_URL || 'http://localhost:3000';

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalUrl = `${baseUrl}${path === '/' ? '' : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonicalUrl,
      siteName: 'Ethiopia Law Firm Demo',
      images: [
        {
          url: '/images/hero_gavel_scales.jpg',
          width: 1200,
          height: 675,
          alt: 'Ethiopia Law Firm Demo — Liberty & Justice',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/hero_gavel_scales.jpg'],
    },
  };
}
