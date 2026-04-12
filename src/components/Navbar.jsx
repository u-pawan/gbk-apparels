import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Our Story', path: '/our-story' },
  { label: 'Collection', path: '/collection' },
  { label: 'Custom Fit', path: '/custom-fit' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <>
      {/* Desktop / Tablet Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-8 py-3.5 rounded-full mt-4 mx-auto max-w-7xl transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 shadow-2xl shadow-orange-900/10'
            : 'bg-white/60'
        } backdrop-blur-xl`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-headline tracking-tighter text-primary">
            GBK Apparels
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-label text-sm font-medium transition-colors duration-300 pb-1 ${
                isActive(link.path)
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            to="/custom-fit"
            className="hidden sm:inline-flex items-center gap-2 cta-gradient text-on-primary px-6 py-2.5 rounded-full font-label font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>
              mail
            </span>
            Inquire
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-surface-container-lowest shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-outline-variant/20">
          <span className="text-xl font-headline text-primary">GBK Apparels</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1 text-secondary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <nav className="px-6 py-8 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-base transition-colors ${
                isActive(link.path)
                  ? 'bg-primary-fixed text-primary font-bold'
                  : 'text-secondary hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="px-6">
          <Link
            to="/custom-fit"
            className="flex items-center justify-center gap-2 cta-gradient text-on-primary w-full py-3.5 rounded-xl font-label font-bold text-sm shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>mail</span>
            Send Inquiry
          </Link>
        </div>
        <div className="absolute bottom-8 left-0 right-0 px-6">
          <p className="text-xs text-secondary text-center font-label">
            Hyderabad's Premier Label Manufacturer
          </p>
        </div>
      </div>
    </>
  )
}
