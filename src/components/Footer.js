import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">

        <div className="footer__brand">
          <span className="footer__lemon" aria-hidden="true">🍋</span>
          <span className="footer__name">Little Lemon</span>
          <p className="footer__desc">
            A family-owned Mediterranean restaurant in Chicago, blending traditional recipes with a modern twist.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <h3>Navigation</h3>
          <ul role="list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><Link to="/#contact">Order Online</Link></li>
            <li><Link to="/#contact">Login</Link></li>
          </ul>
        </nav>

        <div className="footer__contact" id="contact">
          <h3>Contact</h3>
          <address>
            <p>📍 123 Mediterranean Ave, Chicago, IL 60601</p>
            <p>📞 <a href="tel:+13125550123">(312) 555-0123</a></p>
            <p>✉️ <a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a></p>
            <p>🕐 Mon–Sun: 5:00 PM – 10:30 PM</p>
          </address>
        </div>

        <div className="footer__social">
          <h3>Follow Us</h3>
          <ul role="list" className="footer__social-links">
            <li>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Little Lemon on Facebook">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Little Lemon on Instagram">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Little Lemon on Twitter">
                Twitter
              </a>
            </li>
          </ul>
        </div>

      </div>
      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
