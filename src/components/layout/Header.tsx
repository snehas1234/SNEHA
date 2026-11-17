import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import { navLinks, sectionIds } from '../../data/personal'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useTheme } from '../../hooks/useTheme'
import { ThemeToggle } from '../ui/ThemeToggle'

type DisplaySection = 'home' | 'about' | 'skills' | 'projects' | 'contact'

function toDisplay(sectionId: string): DisplaySection {
  return (sectionId === 'journey' ? 'about' : sectionId) as DisplaySection
}

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { activeSection: observedRaw, setActiveSection } = useActiveSection(
    sectionIds,
    'home'
  )
  const activeSection = toDisplay(observedRaw) as DisplaySection

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setMenuOpen(false)
    }

    desktopQuery.addEventListener('change', closeOnDesktop)
    return () => desktopQuery.removeEventListener('change', closeOnDesktop)
  }, [])

  const handleLinkClick = (id: DisplaySection) => {
    setActiveSection(id)
  }

  /* ---------- Desktop sliding pill ---------- */
  const navShellRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<Record<DisplaySection, HTMLAnchorElement | null>>({
    home: null,
    about: null,
    skills: null,
    projects: null,
    contact: null,
  })

  const pillLeft = useMotionValue(0)
  const pillWidth = useMotionValue(0)
  const pillTop = useMotionValue(0)
  const pillHeight = useMotionValue(0)

  const springLeft = useSpring(pillLeft, { stiffness: 500, damping: 30 })
  const springWidth = useSpring(pillWidth, { stiffness: 500, damping: 30 })
  const springTop = useSpring(pillTop, { stiffness: 500, damping: 30 })
  const springHeight = useSpring(pillHeight, { stiffness: 500, damping: 30 })

  useEffect(() => {
    const el = linkRefs.current[activeSection]
    const shell = navShellRef.current
    if (!el || !shell) return
    const rect = el.getBoundingClientRect()
    const srect = shell.getBoundingClientRect()
    pillLeft.set(rect.left - srect.left)
    pillWidth.set(rect.width)
    pillTop.set(rect.top - srect.top)
    pillHeight.set(rect.height)
  }, [activeSection, pillLeft, pillWidth, pillTop, pillHeight])

  /* ---------- Mobile sliding pill ---------- */
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const mobileLinkRefs = useRef<Record<DisplaySection, HTMLAnchorElement | null>>({
    home: null,
    about: null,
    skills: null,
    projects: null,
    contact: null,
  })

  const mpillTop = useMotionValue(0)
  const mpillHeight = useMotionValue(0)
  const mSpringTop = useSpring(mpillTop, { stiffness: 500, damping: 30 })
  const mSpringHeight = useSpring(mpillHeight, { stiffness: 500, damping: 30 })

  useEffect(() => {
    const el = mobileLinkRefs.current[activeSection]
    const menu = mobileMenuRef.current
    if (!el || !menu) return
    const rect = el.getBoundingClientRect()
    const mrect = menu.getBoundingClientRect()
    mpillTop.set(rect.top - mrect.top)
    mpillHeight.set(rect.height)
  }, [activeSection, mpillTop, mpillHeight])

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="container-page flex h-[4.5rem] items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#home"
          className="wordmark w-fit"
          aria-label="Sneha S. — back to home"
          onClick={() => setMenuOpen(false)}
        >
          Sneha <em>S.</em>
        </a>

        <nav aria-label="Primary" className="hidden md:flex md:justify-center">
          <div className="nav-shell relative" ref={navShellRef}>
            {navLinks.map((link) => {
              const id = toDisplay(link.sectionId)
              return (
                <a
                  key={link.sectionId}
                  ref={(el) => {
                    linkRefs.current[id] = el
                  }}
                  href={link.href}
                  className="nav-link"
                  data-active={activeSection === id}
                  aria-current={activeSection === id ? 'page' : undefined}
                  onClick={() => handleLinkClick(id)}
                >
                  {link.label}
                </a>
              )
            })}
            <motion.span
              style={{
                left: springLeft,
                width: springWidth,
                top: springTop,
                height: springHeight,
                zIndex: 0,
              }}
              className="nav-pill"
              aria-hidden="true"
            />
          </div>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            className="icon-button md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-page pb-4">
              <nav className="mobile-menu relative p-2" ref={mobileMenuRef} aria-label="Mobile primary">
                {navLinks.map((link, index) => {
                  const id = toDisplay(link.sectionId)
                  return (
                    <a
                      key={link.sectionId}
                      ref={(el) => {
                        mobileLinkRefs.current[id] = el
                      }}
                      href={link.href}
                      className="mobile-link"
                      data-active={activeSection === id}
                      aria-current={activeSection === id ? 'page' : undefined}
                      onClick={() => {
                        handleLinkClick(id)
                        setMenuOpen(false)
                      }}
                    >
                      <span>{link.label}</span>
                      <span className="font-sans text-[0.6rem] tracking-[0.16em] text-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </a>
                  )
                })}
                <motion.span
                  style={{
                    top: mSpringTop,
                    height: mSpringHeight,
                    zIndex: 0,
                  }}
                  className="nav-pill nav-pill--mobile"
                  aria-hidden="true"
                />
                <div className="mt-1 flex items-center justify-between gap-3 border-t border-line px-3 pt-3 pb-1">
                  <span className="text-[0.65rem] tracking-[0.08em] text-muted uppercase">
                    Web Developer · Kerala
                  </span>
                  <a href="#contact" className="text-xs font-medium text-accent" onClick={() => setMenuOpen(false)}>
                    Let&apos;s connect
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
