/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath: '/blog',
  assetPrefix: '/blog/',
  images: {
    domains: ['aurousacademy.com', 'classiolabs.com', 'prodapi.classiolabs.com', 'media.theoogway.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

};

module.exports = nextConfig;
