import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact | Ethiopia Law Firm Demo',
  description:
    'Demo law firm consultation form and separate LaLi Digital Service agency contact details.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-hidden="true" />}>
      <ContactView />
    </Suspense>
  );
}
