export const metadata = {
  metadataBase: new URL('https://pavandeep.in'),
  icons: {
    icon: [
      { url: '/assets/pk.svg', type: 'image/svg+xml' },
      { url: '/assets/pk-32.png', sizes: '32x32' },
    ],
    apple: '/assets/pk-180.png',
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="application/rss+xml" title="Pavandeep Kumar’s engineering blog" href="/rss.xml" />
        <link
          rel="preload"
          href="/assets/geist-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/assets/style.css" />
        <link rel="stylesheet" href="/assets/showcase.css" />
      </head>
      <body>{children}</body>
    </html>
  )
}
