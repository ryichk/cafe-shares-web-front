/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // 外部画像はVercelの画像最適化（変換課金）を通さず直接配信する。
    // 店舗写真はもともとCSS背景で直接表示しており、next/image経由の変換は使わない。
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imgfp.hotp.jp',
      },
    ],
  },
};

module.exports = nextConfig;
