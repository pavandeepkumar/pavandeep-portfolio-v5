import type { Metadata } from 'next'
import ArchiveLink from '@/app/ArchiveLink'
import './globals.css'
import { Navbar } from '@/v4/shared/ui/navbar'
import { Footer } from '@/v4/shared/ui/footer'
import { siteConfig } from '@/v4/shared/config/site'
import { Providers } from '@/v4/shared/providers/theme-provider'

export const metadata: Metadata = {
  metadataBase: new URL('https://pavandeep.in'),
  title: siteConfig.name + ' | Portfolio v4',
  robots: { index: false },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark scroll-smooth">
      <body className={`font-sans antialiased min-h-screen flex flex-col`}>
        <Providers>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Navbar />
            <main className="flex-1 pt-24 pb-16">{children}</main>
          </div>
          <Footer />
          <ArchiveLink />
        </Providers>
      </body>
    </html>
  )
}
