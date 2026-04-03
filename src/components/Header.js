import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/#about', label: 'About' },
    { to: '/#menu', label: 'Menu' },
    { to: '/booking', label: 'Reservations' },
    { to: '/#contact', label: 'Contact' },
  ];

  return (
    <header className="header" role="banner">
      <div className="container header__inner">
        {/* Logo */}
        <Link to="/" className="header__logo" aria-label="Little Lemon - Go to homepage">
          <span className="logo__lemon" aria-hidden="true">🍋</span>
          <div className="logo__text">
            <span className="logo__name">Little Lemon</span>
            <span className="logo__tagline">Chicago</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="header__nav" aria-label="Main navigation">
          <ul role="list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`nav__link ${location.pathname === link.to ? 'nav__link--active' : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Reserve Button (desktop) */}
        <Link to="/booking" className="header__cta btn btn--primary" aria-label="Reserve a table">
          Reserve a Table
        </Link>

        {/* Mobile Hamburger */}
        <button
          className="header__hamburger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={toggleMenu}
        >
          <span className={`hamburger__bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger__bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger__bar ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        id="mobile-menu"
        className={`header__mobile-nav ${menuOpen ? 'header__mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <ul role="list">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="nav__link"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/booking"
              className="btn btn--primary"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              Reserve a Table
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
