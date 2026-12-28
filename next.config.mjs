/** @type {import('next').NextConfig} */
const config = {
  trailingSlash: true,
  devIndicators: false,
  experimental: { cpus: 2 },
  serverExternalPackages: ['@mdx-js/mdx'],
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: [
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
      {key:'Content-Security-Policy',value:"base-uri 'self'; object-src 'none'; frame-ancestors 'self'"},
    ] }]
  },
  async redirects() {
    return [{ source: '/v6/:path*/', destination: '/:path*/', permanent: false }]
  },
}
export default config
