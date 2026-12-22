import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // Technolog Trade Manager was replaced by All Utility V1 (December 2026).
  async redirects() {
    return [
      { source: '/:locale(en|fa|tr)/projects/technolog-trade-manager', destination: '/:locale/projects/all-utility-v1', permanent: true },
      { source: '/projects/technolog-trade-manager', destination: '/projects/all-utility-v1', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
