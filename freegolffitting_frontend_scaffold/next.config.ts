import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: { typedRoutes: true },
  headers: async () => ([{
    source: '/:path*',
    headers: [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }]
  }])
}

export default nextConfig
