import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import './ConfirmationPage.css';

function ConfirmationPage() {
  const { state } = useLocation();

  // If no booking data, redirect to booking page
  if (!state || !state.booking) {
    return <Navigate to="/booking" replace />;
  }

  const { booking } = state;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="confirmation-page">
      <div className="container confirmation-page__inner">

        <div className="confirmation-card" role="main" aria-labelledby="confirmation-heading">

          <div className="confirmation-card__icon" aria-hidden="true">✅</div>

          <h1 id="confirmation-heading" className="confirmation-card__title">
            Reservation Confirmed!
          </h1>
          <p className="confirmation-card__message">
            Thank you, <strong>{booking.firstName} {booking.lastName}</strong>! Your table has been reserved. A confirmation email will be sent to <strong>{booking.email}</strong>.
          </p>

          {/* Booking Summary */}
          <div className="confirmation-summary" aria-label="Booking summary">
            <h2 className="confirmation-summary__title">Booking Details</h2>

            <dl className="confirmation-summary__list">
              <div className="summary-item">
                <dt>📅 Date</dt>
                <dd>{formatDate(booking.date)}</dd>
              </div>
              <div className="summary-item">
                <dt>🕐 Time</dt>
                <dd>{booking.time}</dd>
              </div>
              <div className="summary-item">
                <dt>👥 Guests</dt>
                <dd>{booking.guests} {parseInt(booking.guests) === 1 ? 'Guest' : 'Guests'}</dd>
              </div>
              {booking.occasion && (
                <div className="summary-item">
                  <dt>🎉 Occasion</dt>
                  <dd>{booking.occasion}</dd>
                </div>
              )}
              {booking.phone && (
                <div className="summary-item">
                  <dt>📞 Phone</dt>
                  <dd>{booking.phone}</dd>
                </div>
              )}
              {booking.specialRequests && (
                <div className="summary-item summary-item--full">
                  <dt>📝 Special Requests</dt>
                  <dd>{booking.specialRequests}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Info note */}
          <div className="confirmation-note" role="note">
            <p>
              <strong>Need to change or cancel?</strong> Please call us at{' '}
              <a href="tel:+13125550123">(312) 555-0123</a> at least 24 hours in advance.
            </p>
          </div>

          {/* Actions */}
          <div className="confirmation-actions">
            <Link to="/" className="btn btn--secondary">
              Back to Home
            </Link>
            <Link to="/booking" className="btn btn--primary">
              Make Another Booking
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ConfirmationPage;
