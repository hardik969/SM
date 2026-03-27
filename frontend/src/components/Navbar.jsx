import { useEffect, useRef, useState } from 'react'
import './Navbar.css'
import { FaAngleDown } from "react-icons/fa6";
const storeLinks = [
  {
    title: 'Laptops',
    description: 'Everyday, gaming, and professional machines.',
  },
  {
    title: 'Phones',
    description: 'Flagship and value picks from trusted brands.',
  },
  {
    title: 'Accessories',
    description: 'Chargers, covers, audio, cables, and wearables.',
  },
  {
    title: 'Pads',
    description: 'Tablets and smart screens for work and entertainment.',
  },
  {
    title: 'Repairment',
    description: 'Fast service for screens, batteries, ports, and more.',
  },
  {
    title: 'Support',
    description: 'Help with setup, warranty, upgrades, and guidance.',
  },
]

function BrandMark() {
  return (
    <span className="navbar-brand-mark" aria-hidden="true">
      <span className="navbar-brand-mark__arc" />
    </span>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm9 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 4h2l2.2 9.2A2 2 0 0 0 9.14 15H18a2 2 0 0 0 1.94-1.5L21 8H7" />
    </svg>
  )
}

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const closeTimerRef = useRef(null)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860) {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current)
      }

      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const openStoreMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }

    setOpenMenu(true)
  }

  const closeStoreMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
    }

    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(false)
      closeTimerRef.current = null
    }, 180)
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen((current) => {
      const next = !current
      if (!next) {
        setOpenMenu(false)
      }
      return next
    })
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setOpenMenu(false)
  }

  return (
    <header className="navbar" onMouseLeave={closeStoreMenu}>
      <div className="navbar__left">
        <a href="/" className="navbar-brand">
          <BrandMark />
          <span>Sameer Mobiles</span>
        </a>

        <button
          type="button"
          className={`navbar-menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
          onClick={toggleMobileMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <a href="/" className="navbar-link" onClick={closeMobileMenu}>
            Home
          </a>

          <div
            className={`navbar-item ${openMenu ? 'is-open' : ''}`}
            onMouseEnter={openStoreMenu}
            onMouseLeave={closeStoreMenu}
          >
            <button
              type="button"
              className="navbar-trigger"
              onFocus={openStoreMenu}
              onClick={() => {
                if (openMenu) {
                  closeStoreMenu()
                  return
                }

                openStoreMenu()
              }}
              aria-expanded={openMenu}
            >
              Store
              <span className="navbar-caret" aria-hidden="true">
              <FaAngleDown />
              </span>
            </button>

            <div
              className="navbar-panel"
              role="menu"
              onMouseEnter={openStoreMenu}
              onMouseLeave={closeStoreMenu}
            >
              <div className="navbar-panel__intro">
                <span className="navbar-panel__eyebrow">Store</span>
                <h3>Everything you need for work, play, care, and support.</h3>
                <p>
                  Explore Sameer Mobiles across devices, accessories, and after-sales help.
                </p>
              </div>

              <div className="navbar-panel__divider" aria-hidden="true" />

              <div className="navbar-panel__grid">
                {storeLinks.map((link) => (
                  <a key={link.title} className="navbar-panel__link" href="/" onClick={closeMobileMenu}>
                    <span className="navbar-panel__title">{link.title}</span>
                    <span className="navbar-panel__desc">{link.description}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a href="/" className="navbar-link" onClick={closeMobileMenu}>
            Blogs
          </a>
          <a href="/" className="navbar-link" onClick={closeMobileMenu}>
            Deals
          </a>

          <a href="/" className="navbar-cart navbar-cart--mobile" onClick={closeMobileMenu}>
            <span>Pre-Order</span>
            <CartIcon />
          </a>
        </nav>
      </div>

      <a href="/" className="navbar-cart navbar-cart--desktop">
        <span>Pre-Order</span>
        <CartIcon />
      </a>
    </header>
  )
}

export default Navbar
