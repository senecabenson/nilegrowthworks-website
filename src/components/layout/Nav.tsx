'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogoMark } from '@/components/site/LogoMark'
import { siteContent } from '@/content/site'

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { links, cta } = siteContent.nav

  useEffect(() => setOpen(false), [pathname])

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? ('page' as const) : undefined)

  return (
    <header className="site-head" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="NILE GrowthWorks home">
          <LogoMark />
          <span>
            NILE<small>GrowthWorks</small>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={cta.href} className="btn hidden sm:inline-flex">
            {cta.label}
          </Link>
          <Link href={cta.href} className="btn sm:hidden">
            {cta.short}
          </Link>
          <button
            type="button"
            className="nav-link min-h-[44px] px-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="wrap border-t border-rule py-3 md:hidden">
        <ul>
          {[...links, { label: 'Contact', href: '/contact' }].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="flex min-h-[48px] items-center text-lg font-semibold" aria-current={current(link.href)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
