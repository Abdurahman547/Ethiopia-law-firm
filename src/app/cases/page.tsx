import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { CasesView } from '@/components/views/CasesView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Case Studies | Ethiopia Law Firm Demo',
  description:
    'Fictional sample case studies demonstrating legal portfolio layout by LaLi Digital Service.',
  path: '/cases',
});

export default function CasesPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-hidden="true" />}>
      <CasesView />
    </Suspense>
  );
}
