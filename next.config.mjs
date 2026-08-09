/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Static export friendly, images are pre-sized WebP in /public
    unoptimized: true,
  },
};

export default nextConfig;
