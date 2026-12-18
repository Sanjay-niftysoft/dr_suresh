import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../data/data.js'
import ScrollProgress from '../components/animations/ScrollProgress.jsx'
import { EASE_PREMIUM } from '../utils/animationVariants.js'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Doctor', to: '/about-doctor' },
  { label: 'Services', to: '/services' },
  { label: 'Specialisations', to: '/specialisations' },
  { label: 'Gallery', to: '/gallery' },
]

function Header({ activeSpecialisationId = '' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <ScrollProgress />
      <motion.header
        ref={headerRef}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_PREMIUM }}
        className={`site-header fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-ivory px-[2.9%] transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_6px_24px_rgba(0,0,0,0.08)]' : ''
        }`}
      >
      <Link className="brand" to="/" aria-label="Dr. Suresh Kumar Bondili home">
        <img src="/demo/drsuresh/logo.png" alt="Dr. Suresh Kumar Bondili - Oncologist" />
      </Link>

      <nav aria-label="Main navigation" className="navigation">
        {navigation.map(({ label, to }) =>
          label === 'Services' ? (
            <div
              className="relative"
              key={label}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                className="group relative inline-flex items-center gap-1 py-1 text-black no-underline transition-opacity hover:opacity-75"
                to={to}
                onClick={() => setServicesOpen(false)}
              >
                <span>{label}</span>
                <span className="text-[10px]" aria-hidden="true">▾</span>
                <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#851C40] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                    className="absolute top-full left-0 z-50 min-w-[220px] pt-3"
                  >
                    <div className="overflow-hidden rounded-[10px] border border-burgundy/15 bg-white py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="block px-4 py-2.5 text-[14px] font-medium text-[#111111] no-underline transition-colors hover:bg-[#FDF0F3] hover:text-[#900D3B]"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              className="group relative py-1 text-black no-underline transition-opacity hover:opacity-75"
              to={to}
              key={label}
            >
              <span>{label}</span>
              <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#851C40] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          )
        )}
      </nav>

      <Link
        className="header-book rounded-[10px] bg-burgundy px-5 py-2 text-center text-ivory no-underline transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#610f2b] active:scale-95"
        to="/contact#booking-form"
      >
        BOOK APPOINTMENT
      </Link>

      <button
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        className="menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span />
        <span />
      </button>

      <nav
        aria-label="Mobile navigation"
        className={`mobile-navigation ${menuOpen ? 'mobile-navigation-open' : ''}`}
        id="mobile-navigation"
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setMenuOpen(false)
        }}
      >
        {navigation.map(({ label, to }) =>
          label === 'Services' ? (
            <div key={label} className="flex flex-col">
              <Link to={to} onClick={() => setMenuOpen(false)}>
                {label}
              </Link>
              <div className="mt-1 flex flex-col gap-1 pl-4">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="text-sm text-[#4b5563]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link to={to} key={label} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          )
        )}
        <Link
          className="mobile-book"
          to="/appointment"
          onClick={() => setMenuOpen(false)}
        >
          BOOK APPOINTMENT
        </Link>
      </nav>
    </motion.header>
    </>
  )
}

export default Header