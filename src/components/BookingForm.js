import React, { useState } from 'react';
import { validateBookingForm } from '../utils/validation';
import './BookingForm.css';

function BookingForm({ availableTimes, onDateChange, onSubmit, today }) {
  const [formData, setFormData] = useState({
    date: today,
    time: '',
    guests: '2',
    occasion: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Handle field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    // Update available times when date changes
    if (name === 'date') {
      onDateChange(value);
    }

    // Live validation for touched fields
    if (touched[name]) {
      const { errors: newErrors } = validateBookingForm(updated);
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  // Mark field as touched on blur
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const { errors: newErrors } = validateBookingForm(formData);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields touched
    const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    const { isValid, errors: validationErrors } = validateBookingForm(formData);
    setErrors(validationErrors);

    if (isValid) {
      onSubmit(formData);
    } else {
      // Focus first error field
      const firstErrorField = document.querySelector('[aria-invalid="true"]');
      if (firstErrorField) firstErrorField.focus();
    }
  };

  const getFieldProps = (name) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': touched[name] && errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table reservation form"
      noValidate
    >
      {/* ===== RESERVATION DETAILS ===== */}
      <fieldset className="form-section">
        <legend className="form-section__title">Reservation Details</legend>

        <div className="form-row form-row--two">
          {/* Date */}
          <div className="form-group">
            <label htmlFor="date" className="form-label">
              Date <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="date"
              className={`form-input ${touched.date && errors.date ? 'form-input--error' : ''}`}
              min={today}
              required
              {...getFieldProps('date')}
            />
            {touched.date && errors.date && (
              <span id="date-error" className="form-error" role="alert" aria-live="polite">
                {errors.date}
              </span>
            )}
          </div>

          {/* Time */}
          <div className="form-group">
            <label htmlFor="time" className="form-label">
              Time <span aria-hidden="true" className="required-star">*</span>
            </label>
            <select
              className={`form-input form-select ${touched.time && errors.time ? 'form-input--error' : ''}`}
              required
              {...getFieldProps('time')}
            >
              <option value="">-- Select a time --</option>
              {availableTimes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {touched.time && errors.time && (
              <span id="time-error" className="form-error" role="alert" aria-live="polite">
                {errors.time}
              </span>
            )}
          </div>
        </div>

        <div className="form-row form-row--two">
          {/* Guests */}
          <div className="form-group">
            <label htmlFor="guests" className="form-label">
              Number of Guests <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="number"
              className={`form-input ${touched.guests && errors.guests ? 'form-input--error' : ''}`}
              min="1"
              max="10"
              required
              {...getFieldProps('guests')}
            />
            {touched.guests && errors.guests && (
              <span id="guests-error" className="form-error" role="alert" aria-live="polite">
                {errors.guests}
              </span>
            )}
          </div>

          {/* Occasion */}
          <div className="form-group">
            <label htmlFor="occasion" className="form-label">
              Occasion <span className="optional-tag">(optional)</span>
            </label>
            <select
              className="form-input form-select"
              {...getFieldProps('occasion')}
            >
              <option value="">-- Select occasion --</option>
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Business Dinner">Business Dinner</option>
              <option value="Date Night">Date Night</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* ===== PERSONAL DETAILS ===== */}
      <fieldset className="form-section">
        <legend className="form-section__title">Your Details</legend>

        <div className="form-row form-row--two">
          {/* First Name */}
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">
              First Name <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="text"
              className={`form-input ${touched.firstName && errors.firstName ? 'form-input--error' : ''}`}
              placeholder="e.g. Jane"
              required
              autoComplete="given-name"
              {...getFieldProps('firstName')}
            />
            {touched.firstName && errors.firstName && (
              <span id="firstName-error" className="form-error" role="alert" aria-live="polite">
                {errors.firstName}
              </span>
            )}
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label htmlFor="lastName" className="form-label">
              Last Name <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="text"
              className={`form-input ${touched.lastName && errors.lastName ? 'form-input--error' : ''}`}
              placeholder="e.g. Smith"
              required
              autoComplete="family-name"
              {...getFieldProps('lastName')}
            />
            {touched.lastName && errors.lastName && (
              <span id="lastName-error" className="form-error" role="alert" aria-live="polite">
                {errors.lastName}
              </span>
            )}
          </div>
        </div>

        <div className="form-row form-row--two">
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="email"
              className={`form-input ${touched.email && errors.email ? 'form-input--error' : ''}`}
              placeholder="e.g. jane@email.com"
              required
              autoComplete="email"
              {...getFieldProps('email')}
            />
            {touched.email && errors.email && (
              <span id="email-error" className="form-error" role="alert" aria-live="polite">
                {errors.email}
              </span>
            )}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone Number <span className="optional-tag">(optional)</span>
            </label>
            <input
              type="tel"
              className={`form-input ${touched.phone && errors.phone ? 'form-input--error' : ''}`}
              placeholder="e.g. (312) 555-0123"
              autoComplete="tel"
              {...getFieldProps('phone')}
            />
            {touched.phone && errors.phone && (
              <span id="phone-error" className="form-error" role="alert" aria-live="polite">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        {/* Special Requests */}
        <div className="form-group">
          <label htmlFor="specialRequests" className="form-label">
            Special Requests <span className="optional-tag">(optional)</span>
          </label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            className="form-input form-textarea"
            placeholder="e.g. Window table, high chair, allergy info..."
            rows={3}
            value={formData.specialRequests}
            onChange={handleChange}
            aria-describedby="specialRequests-hint"
          />
          <span id="specialRequests-hint" className="form-hint">
            Let us know about any dietary requirements or special arrangements.
          </span>
        </div>
      </fieldset>

      {/* Required fields note */}
      <p className="form-required-note">
        <span aria-hidden="true" className="required-star">*</span> Required fields
      </p>

      {/* Submit */}
      <button
        type="submit"
        className="btn btn--primary btn--large"
        aria-label="Submit table reservation"
      >
        Confirm Reservation
      </button>
    </form>
  );
}

export default BookingForm;
