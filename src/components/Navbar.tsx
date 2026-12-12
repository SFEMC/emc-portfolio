import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CalendlyButton from './CalendlyButton'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Product Management', path: '/product-management' },
  { label: 'Education Cloud', path: '/education-cloud' },
  { label: 'Experience', path: '/experience' },
  { label: 'Writing', path: '/writing' },
  { label: 'About', path: '/about' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    // Hide on scroll-down past threshold; show on scroll-up or near top.
    // Threshold avoids flicker when the page bounces at the very top.
    const HIDE_THRESHOLD = 120
    const DELTA = 6
    let lastY = window.scrollY

    function onScroll() {
      const y = window.scrollY
      setScrolled(y > 8)
      // Always show the menu while the mobile drawer is open
      if (mobileOpen) {
        setHidden(false)
        lastY = y
        return
      }
      if (y < HIDE_THRESHOLD) {
        setHidden(false)
      } else if (y - lastY > DELTA) {
        setHidden(true)
      } else if (lastY - y > DELTA) {
        setHidden(false)
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [mobileOpen])

  function isActive(path: string) {
    return pathname === path || (path !== '/' && pathname.startsWith(path))
  }

  return (
    <nav
      className="sticky top-0 z-50 border-b will-change-transform"
      style={{
        backgroundColor: scrolled ? 'rgba(245,245,242,0.88)' : 'var(--warm-white)',
        backdropFilter: scrolled ? 'saturate(160%) blur(8px)' : 'none',
        borderColor: 'var(--border-light, #E3E3DE)',
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 250ms cubic-bezier(0.4, 0, 0.2, 1), background-color 200ms, backdrop-filter 200ms',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-[84px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/logo-navy.png" alt="Eddystone Mersey Consulting" className="h-[52px] w-auto" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-[15px] font-semibold transition-colors"
              style={{ color: isActive(item.path) ? 'var(--gold)' : 'var(--navy-primary)' }}
            >
              {item.label}
            </Link>
          ))}
          <CalendlyButton className="btn-primary">
            Book a call
          </CalendlyButton>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--navy-primary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {mobileOpen ? (
              <><path d="M18 6L6 18M6 6l12 12"/></>
            ) : (
              <><path d="M3 6h18M3 12h18M3 18h18"/></>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t" style={{ borderColor: 'var(--border-light, #E3E3DE)' }}>
          <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-[15px] font-semibold rounded transition-colors"
                style={{ color: isActive(item.path) ? 'var(--gold)' : 'var(--navy-primary)' }}
              >
                {item.label}
              </Link>
            ))}
            <CalendlyButton
              className="btn-primary mt-3 justify-center"
              onAfter={() => setMobileOpen(false)}
            >
              Book a call
            </CalendlyButton>
          </div>
        </div>
      )}
    </nav>
  )
}
