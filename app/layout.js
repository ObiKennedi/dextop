import './globals.scss'
import TopNav from '@/components/TopNav'
import Footer from '@/components/Footer'


export const metadata = {
  title: 'Dex — Job Board',
  description: 'Dark futuristic job board UI built with Next.js, Sass, and GSAP',
  icons: {
    icon: "/icons/logo.png"
  }
}


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <TopNav />
          <main className="container">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}