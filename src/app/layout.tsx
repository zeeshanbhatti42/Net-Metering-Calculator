import React from 'react'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import NavBar from '@/components/NavBar'
import '../styles/globals.css'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })

export const metadata = {
  title: 'Net Metering Calculator Pro',
  description: 'Solar net metering bill calculator — track import/export units and compute your monthly bill.',
}

const footerLinks = [
  { href: '/about',          label: 'About' },
  { href: '/how-to-use',     label: 'How to Use' },
  { href: '/faq',            label: 'FAQ' },
  { href: '/contact',        label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/disclaimer',     label: 'Disclaimer' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <NavBar />
        {children}
        <div className="footerOuter">
          <footer className="footer no-print">
            <p className="footer-app">
              Net Metering Calculator Pro&nbsp;
              <span className="footer-version">v1.0</span>
            </p>
            <div className="footer-divider" />
            <nav className="footerNav" aria-label="Footer navigation">
              {footerLinks.map(({ href, label }) => (
                <Link key={href} href={href} className="footerNavLink">{label}</Link>
              ))}
            </nav>
            <div className="footer-divider" />
            <p className="footer-by">Developed &amp; Designed by</p>
            <p className="footer-name">Zeeshan Bhatti</p>
            <p className="footer-copy">© 2026 All Rights Reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  )
}
