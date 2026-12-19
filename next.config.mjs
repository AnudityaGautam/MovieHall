
const nextConfig = {
  output: 'export',
  basePath: '/MovieHall',
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
