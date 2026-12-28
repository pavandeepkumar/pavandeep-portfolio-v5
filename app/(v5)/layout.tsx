import ArchiveLink from '@/app/ArchiveLink'
import '@/src/index.css'

export const metadata = { title: 'Pavandeep Kumar | Portfolio v5', robots: { index: false } }
export const viewport = { themeColor: '#0d0d0c' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
        />
      </head>
      <body>
        {children}
        <ArchiveLink />
      </body>
    </html>
  )
}
