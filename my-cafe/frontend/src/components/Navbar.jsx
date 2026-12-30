import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { useCart } from '../context/useCart.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()
  const closeMenu = () => setMenuOpen(false)

  function handleLogout() {
    logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="mobile-brand" to="/" aria-label="Mivora Café home" onClick={closeMenu}>
          <img src="/mivora-logo.png" alt="Mivora Café" />
        </Link>

        <nav aria-label="Main navigation">
          <ul id="main-menu" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
            <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/menu" onClick={closeMenu}>Menu</NavLink></li>
            <li><a href="/#our-story" onClick={closeMenu}>About</a></li>
            <li className="nav-brand-item">
              <Link className="brand nav-brand" to="/" aria-label="Mivora Café home" onClick={closeMenu}>
                <img src="/mivora-logo.png" alt="Mivora Café" />
              </Link>
            </li>
            <li><NavLink to="/menu/multicuisine" onClick={closeMenu}>Cuisines</NavLink></li>
            <li><a href="/#contact" onClick={closeMenu}>Contact</a></li>
            <li><a href="/#our-story" onClick={closeMenu}>Stories</a></li>
            <li className="nav-auth-item">
              <div className="nav-actions">
                {isAuthenticated ? (
                  <>
                    <span className="nav-user" title={user?.email}>{user?.name ?? 'Account'}</span>
                    <button className="nav-signup nav-logout" type="button" onClick={handleLogout}>Log out</button>
                  </>
                ) : (
                  <>
                    <Link className="nav-login" to="/login" onClick={closeMenu}>Log in</Link>
                    <Link className="nav-signup" to="/register" onClick={closeMenu}>Sign up</Link>
                  </>
                )}
                <Link className="cart-placeholder" to="/cart" aria-label={`Cart with ${itemCount} items`} onClick={closeMenu}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 8h14l1 13H4L5 8Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
                </Link>
              </div>
            </li>
          </ul>
        </nav>

        <button
          className="mobile-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
