import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Leptis Groups — Advancing Growth Through Trusted Solutions' },
      { name: 'description', content: 'Leptis Groups is a UAE-based multi-sector enterprise covering logistics, trading, exports, and retail since 2016.' },
      { name: 'theme-color', content: '#194a9a' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <PageLayout>{children}</PageLayout>
        <Scripts />
      </body>
    </html>
  )
}

function PageLayout({ children }: { children: React.ReactNode }) {
  const { location } = useRouterState()
  const isAdmin = location.pathname.startsWith('/admin')

  if (isAdmin) {
    return <>{children}</>
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
