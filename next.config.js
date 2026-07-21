/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
  },
  // For GitHub Pages deployment
  basePath: process.env.GITHUB_PAGES === 'true' ? '/father-tribute' : '',
  assetPrefix: process.env.GITHUB_PAGES === 'true' ? '/father-tribute/' : '',
};

module.exports = nextConfig;
