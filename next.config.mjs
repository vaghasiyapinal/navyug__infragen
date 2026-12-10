/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['localhost', '192.168.4.122', '10.212.135.2', '10.183.87.25'],
  images: {
    unoptimized: true
  }
};

export default nextConfig;
