import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/api/:path*/', destination: 'https://bozorakbeckand.softclub.win/api/:path*/' },
      { source: '/api/:path*', destination: 'https://bozorakbeckand.softclub.win/api/:path*/' },
    ]
  },
};

export default withNextIntl(nextConfig);
