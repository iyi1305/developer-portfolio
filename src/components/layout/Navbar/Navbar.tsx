import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, X, Mail } from 'lucide-react'
import './Navbar.css'

const navigationLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navbarRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isMenuOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !navbarRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.addEventListener('pointerdown', handleOutsideClick)

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('pointerdown', handleOutsideClick)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1001px)')

    function closeOnDesktop() {
      if (desktop.matches) {
        setIsMenuOpen(false)
      }
    }

    desktop.addEventListener('change', closeOnDesktop)

    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [])

  return (
    <header className="navbar-wrapper" ref={navbarRef}>
      <nav className="navbar" aria-label="Main navigation">
        <a
          href="#home"
          className="navbar-brand"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Iyioluwa Shofowora home"
        >
          <span className="navbar-logo">IS</span>

          <span className="navbar-name">
            Iyioluwa.
          </span>
        </a>

        <div className="navbar-links">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar-link"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar-actions">
          <a
            href="mailto:iyioluwashofowora@gmail.com"
            className="navbar-contact"
          >
            <Mail size={18} aria-hidden="true" />
            Contact me
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className={`navbar-toggle ${
              isMenuOpen ? 'navbar-toggle-open' : ''
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
            }}
          >
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mobile-navigation-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
