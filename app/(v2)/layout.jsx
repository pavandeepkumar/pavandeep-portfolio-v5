import ArchiveLink from '@/app/ArchiveLink'

export const metadata = { title: 'Pavandeep Kumar | Portfolio v2', robots: { index: false } }

export default function Layout({ children }) {
  return (
    <html lang="en" className="__variable_e8ce0c __variable_3c557b antialiased">
      <head>
        <link rel="stylesheet" href="/v2/archive.css" />
      </head>
      <body className="font-sans">
        {children}
        <ArchiveLink />
      </body>
    </html>
  )
}
