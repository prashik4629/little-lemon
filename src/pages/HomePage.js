import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const menuItems = [
  {
    id: 1,
    name: 'Greek Salad',
    price: '$12.99',
    description: 'The best salad in town — fresh veggies, feta cheese and our special olive oil dressing.',
    emoji: '🥗',
    category: 'Starters',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made with fresh tomatoes, basil and garlic on toasted sourdough bread.',
    emoji: '🥖',
    category: 'Starters',
  },
  {
    id: 3,
    name: 'Grilled Fish',
    price: '$20.00',
    description: 'Fresh Mediterranean sea bass grilled with lemon, olive oil and aromatic herbs.',
    emoji: '🐟',
    category: 'Mains',
  },
  {
    id: 4,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: 'This comes straight from grandma\'s recipe book — every bite is pure Mediterranean sunshine.',
    emoji: '🍋',
    category: 'Desserts',
  },
];

const testimonials = [
  { id: 1, name: 'Maria S.', rating: 5, text: 'Absolutely amazing food and atmosphere. The Greek salad is the best I\'ve ever had!' },
  { id: 2, name: 'John D.', rating: 5, text: 'Wonderful dining experience. The staff was attentive and the lemon dessert was incredible.' },
  { id: 3, name: 'Priya K.', rating: 4, text: 'Authentic Mediterranean flavors in the heart of Chicago. Will definitely return!' },
];

function StarRating({ rating }) {
  return (
    <div className="stars" aria-label={`Rating: ${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} aria-hidden="true">{s <= rating ? '★' : '☆'}</span>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <div className="home-page">

      {/* ===== HERO ===== */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero__inner">
          <div className="hero__content">
            <h1 id="hero-heading" className="hero__title">Little Lemon</h1>
            <h2 className="hero__subtitle">Chicago</h2>
            <p className="hero__description">
              We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist. Come taste the sun-kissed flavours of the Mediterranean coast.
            </p>
            <Link
              to="/booking"
              className="btn btn--primary hero__cta"
              aria-label="Reserve a table at Little Lemon"
            >
              Reserve a Table
            </Link>
          </div>
          <div className="hero__image" aria-hidden="true">
            <div className="hero__image-placeholder">
              <span>🍽️</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS / MENU ===== */}
      <section className="menu-highlights" id="menu" aria-labelledby="menu-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="menu-heading" className="section-title">This Week's Specials</h2>
            <Link to="/#menu" className="btn btn--secondary" aria-label="View the full menu">
              Online Menu
            </Link>
          </div>
          <ul className="menu-grid" role="list" aria-label="Featured menu items">
            {menuItems.map((item) => (
              <li key={item.id} className="menu-card">
                <div className="menu-card__image" aria-hidden="true">
                  <span>{item.emoji}</span>
                </div>
                <div className="menu-card__body">
                  <div className="menu-card__header">
                    <h3 className="menu-card__name">{item.name}</h3>
                    <span className="menu-card__price">{item.price}</span>
                  </div>
                  <p className="menu-card__desc">{item.description}</p>
                  <span className="menu-card__category">{item.category}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials" aria-labelledby="testimonials-heading">
        <div className="container">
          <h2 id="testimonials-heading" className="section-title section-title--light">What Our Guests Say</h2>
          <ul className="testimonials__grid" role="list" aria-label="Customer testimonials">
            {testimonials.map((t) => (
              <li key={t.id} className="testimonial-card">
                <StarRating rating={t.rating} />
                <blockquote className="testimonial-card__text">"{t.text}"</blockquote>
                <cite className="testimonial-card__author">— {t.name}</cite>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="about" id="about" aria-labelledby="about-heading">
        <div className="container about__inner">
          <div className="about__content">
            <h2 id="about-heading" className="section-title">About Little Lemon</h2>
            <p>
              Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to Chicago in 2001. The idea was to cook authentic Italian food the way it was meant to be — simple, fresh, and full of love.
            </p>
            <p>
              We source our ingredients locally and change our menu seasonally to bring you the very best Mediterranean cuisine every time you visit.
            </p>
          </div>
          <div className="about__image" aria-hidden="true">
            <div className="about__image-placeholder">
              <span>👨‍🍳</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default HomePage;
