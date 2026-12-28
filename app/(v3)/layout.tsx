import '@/v3/index.css'
import ArchiveLink from '@/app/ArchiveLink'

export const metadata = { title: 'Pavandeep Kumar | Portfolio v3', robots: { index: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        {children}
        <ArchiveLink />
      </body>
    </html>
  )
}
