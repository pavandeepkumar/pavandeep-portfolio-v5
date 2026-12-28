/** @type {import('next').NextConfig} */
const config = {
  trailingSlash: true,
  devIndicators: false,
  experimental: { cpus: 2 },
  serverExternalPackages: ['@mdx-js/mdx'],
  async redirects() {
    return [{ source: '/v6/:path*/', destination: '/:path*/', permanent: false }]
  },
}
export default config
