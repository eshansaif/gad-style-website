/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "www.outletexpense.xyz",
      "picsum.photos",
      "i.ibb.co.com",
      "www.fb.com",
      "www.youtube.com",
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
