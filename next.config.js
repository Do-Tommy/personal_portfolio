/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.CF_PAGES === '1' ? { output: 'export' } : {}),
  reactStrictMode: true,
  transpilePackages: ['@designcodeio/threeui'],
  images: {
    unoptimized: process.env.CF_PAGES === '1',
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  webpack(config, { isServer }) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: { and: [/\.(js|ts|md)x?$/] },
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            prettier: false,
            svgo: true,
            svgoConfig: { plugins: [{ removeViewBox: false }] },
            titleProp: true,
          },
        },
      ],
    })
    if (!isServer) {
      config.resolve = {
        ...config.resolve,
        fallback: {
          ...config.resolve.fallback,
          net: false,
          dns: false,
          tls: false,
          fs: false,
          request: false,
        },
      }
    }
    return config
  },
}

module.exports = nextConfig
