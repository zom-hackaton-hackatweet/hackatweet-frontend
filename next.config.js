/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: false, // 👈 Désactive le minificateur défaillant
  images: {
    domains: [],
  },
};

module.exports = nextConfig;
