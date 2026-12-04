/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/MovieHall',
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
