import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    'ais-dev-vabhglxr6udbfme4siqwmt-131249444726.europe-west2.run.app',
    'ais-pre-vabhglxr6udbfme4siqwmt-131249444726.europe-west2.run.app',
    '**.run.app',
    '**.googleusercontent.com',
  ],
};

export default nextConfig;
