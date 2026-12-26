import type { NextConfig } from 'next'

// GitHub Pages only serves static files
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
}

export default nextConfig
