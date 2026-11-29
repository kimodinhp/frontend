/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 为 Docker 部署留口；Vercel 会忽略该字段。
  // 注意：开启后 `next start` 会打印 "does not work with output: standalone" 告警，属预期行为；
  // 生产容器应运行 `node .next/standalone/server.js`（见后续 change add-container-deploy）。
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
