'use client'
import { useState, useEffect } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Offers', to: '/offers' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouterState()
  const currentPath = router.location.pathname

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [currentPath])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isHome = currentPath === '/'
  const isTransparent = !scrolled && isHome

  return (
    <>
      <nav className={`navbar ${isTransparent ? 'navbar-transparent' : 'navbar-scrolled'}`}>
        <div className="container mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 z-10">
              <div className="w-10 h-10 bg-[#194a9a] rounded-xl flex items-center justify-center text-white font-black text-lg">
                L
              </div>
              <div>
                <div className={`text-base font-black tracking-wide transition-colors ${isTransparent ? 'text-white' : 'text-[#0f2e62]'}`}>
                  LEPTIS
                </div>
                <div className={`text-[10px] font-semibold tracking-[0.25em] uppercase transition-colors ${isTransparent ? 'text-white/60' : 'text-gray-400'}`}>
                  Groups
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => {
                const isActive = link.to === '/' ? currentPath === '/' : currentPath.startsWith(link.to)
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-[#e30613] bg-red-50/80'
                        : isTransparent
                          ? 'text-white/80 hover:text-white hover:bg-white/10'
                          : 'text-gray-600 hover:text-[#194a9a] hover:bg-[#f0f4ff]'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden md:flex btn-primary py-2.5 px-5 text-sm"
              >
                Get in Touch
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`md:hidden flex flex-col gap-1.5 w-9 h-9 items-center justify-center rounded-lg transition-colors ${
                  isTransparent ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
                aria-label="Toggle menu"
              >
                <span className={`block h-0.5 w-5 rounded transition-all ${isTransparent ? 'bg-white' : 'bg-gray-700'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block h-0.5 w-5 rounded transition-all ${isTransparent ? 'bg-white' : 'bg-gray-700'} ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 w-5 rounded transition-all ${isTransparent ? 'bg-white' : 'bg-gray-700'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#194a9a] font-black text-lg">
            L
          </div>
          <div className="text-white font-black tracking-wide text-lg">LEPTIS GROUPS</div>
        </div>
        <nav className="flex flex-col gap-2 mb-auto">
          {navLinks.map(link => {
            const isActive = link.to === '/' ? currentPath === '/' : currentPath.startsWith(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-6 py-4 rounded-xl text-lg font-semibold transition-all ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/08'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
        <div className="pt-8 border-t border-white/10">
          <Link to="/contact" className="btn-primary w-full justify-center text-base py-4">
            Get in Touch
          </Link>
          <p className="text-white/40 text-xs text-center mt-4">© 2024 Leptis Groups. All rights reserved.</p>
        </div>
      </div>
    </>
  )
}
