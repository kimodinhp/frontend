/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 为 Docker 部署留口；Vercel 会忽略该字段。
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8080/api/:path*',
      },
    ]
  },
}

export default nextConfig
