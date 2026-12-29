import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)

/** @type {import('next').NextConfig} */
const config = {
  trailingSlash: true,
  devIndicators: false,
  experimental: { cpus: 2 },
  serverExternalPackages: ['@mdx-js/mdx'],
  webpack(config,{isServer}) {
    // Markdown runs in a worker, so resolve the DOM-free entity table.
    if(!isServer)config.resolve.alias['decode-named-character-reference$']=require.resolve('decode-named-character-reference')
    return config
  },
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
