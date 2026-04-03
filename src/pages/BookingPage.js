import React from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { useBooking } from '../hooks/useBooking';
import './BookingPage.css';

function BookingPage() {
  const { availableTimes, updateTimes, submitForm, today } = useBooking();
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    const success = submitForm(formData);
    if (success) {
      navigate('/confirmation', { state: { booking: formData } });
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-page__hero">
        <div className="container">
          <h1 className="booking-page__title">Reserve a Table</h1>
          <p className="booking-page__subtitle">
            Join us for an unforgettable Mediterranean dining experience in the heart of Chicago.
          </p>
        </div>
      </div>

      <div className="container booking-page__content">
        <div className="booking-page__info">
          <div className="info-card">
            <span className="info-card__icon" aria-hidden="true">📍</span>
            <div>
              <h3>Location</h3>
              <p>123 Mediterranean Ave<br />Chicago, IL 60601</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-card__icon" aria-hidden="true">🕐</span>
            <div>
              <h3>Hours</h3>
              <p>Monday – Sunday<br />5:00 PM – 10:30 PM</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-card__icon" aria-hidden="true">📞</span>
            <div>
              <h3>Call Us</h3>
              <p><a href="tel:+13125550123">(312) 555-0123</a></p>
            </div>
          </div>
          <div className="info-card info-card--note">
            <span className="info-card__icon" aria-hidden="true">ℹ️</span>
            <div>
              <h3>Large Groups</h3>
              <p>For parties of more than 10, please call us directly.</p>
            </div>
          </div>
        </div>

        <div className="booking-page__form-wrapper">
          <BookingForm
            availableTimes={availableTimes}
            onDateChange={updateTimes}
            onSubmit={handleSubmit}
            today={today}
          />
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
