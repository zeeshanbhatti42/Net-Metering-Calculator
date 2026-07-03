'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const links = [
  { href: '/',           label: 'Home' },
  { href: '/about',      label: 'About' },
  { href: '/how-to-use', label: 'How to Use' },
  { href: '/faq',        label: 'FAQ' },
  { href: '/contact',    label: 'Contact' },
]

export default function NavBar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved === 'true') {
      setDark(true)
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }, [])

  function toggleDark() {
    const next = !dark
    setDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
    localStorage.setItem('darkMode', String(next))
  }

  return (
    <nav className="navbar no-print" aria-label="Main navigation">
      <div className="navInner">
        <Link href="/" className="navBrand" onClick={() => setOpen(false)}>
          ⚡ Net Metering Pro
        </Link>

        <ul className={`navLinks${open ? ' navOpen' : ''}`} role="list">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`navLink${pathname === href ? ' navActive' : ''}`}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button className="darkToggleNav no-print" onClick={toggleDark} aria-label="Toggle dark mode">
          {dark ? '☀️' : '🌙'}
        </button>

        <button
          className="navToggle"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
