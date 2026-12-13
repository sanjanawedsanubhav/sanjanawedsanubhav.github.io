import type { NextConfig } from 'next';

/**
 * Static export for GitHub Pages.
 *  - Custom domain or <user>.github.io root site: leave NEXT_PUBLIC_BASE_PATH empty.
 *  - Project page (https://<user>.github.io/<repo>): set NEXT_PUBLIC_BASE_PATH=/<repo>.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true, // nested routes work on GitHub Pages without rewrites
  images: { unoptimized: true }, // no image server on static hosting
  reactStrictMode: true,
  poweredByHeader: false,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
