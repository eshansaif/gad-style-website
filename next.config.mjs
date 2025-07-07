// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["picsum.photos"], // allow picsum.photos for next/image
    remotePatterns: [new URL("https://assets.example.com/account123/**")],
  },
};

export default nextConfig;
