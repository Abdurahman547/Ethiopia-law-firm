import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Legal Services | Ethiopia Law Firm Demo',
  description:
    'Seven sample practice areas ready to customize for law firms in East Oromia and Ethiopia.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-hidden="true" />}>
      <ServicesView />
    </Suspense>
  );
}
