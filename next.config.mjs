/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Addresses the dev site may be opened from (e.g. 172.27.0.1:3000 or a phone on the same Wi-Fi).
  allowedDevOrigins: [
    'localhost',
    '192.168.4.122',
    '10.212.135.2',
    '10.183.87.25',
    '172.27.0.1',
    '192.168.*.*',
    '10.*.*.*',
    '172.*.*.*',
  ],
  images: {
    unoptimized: true
  }
};

export default nextConfig;
