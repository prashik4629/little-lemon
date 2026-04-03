# 🍋 Little Lemon Restaurant — Table Booking App

A React web application for the Little Lemon Mediterranean restaurant, built as the Meta Front-End Developer Capstone project. Users can browse the restaurant, reserve a table with full form validation, and receive a booking confirmation.

---

## 🚀 Live Features

- **Home Page** — Hero section, weekly specials menu, customer testimonials, and about section
- **Booking Page** — Full table reservation form with:
  - Date picker (future dates only)
  - Dynamic available time slots (fetched per date)
  - Guest count (1–10 with validation)
  - Occasion selection
  - Personal details with email/phone validation
  - Special requests textarea
  - Real-time inline validation with accessible error messages
- **Confirmation Page** — Booking summary shown after successful submission
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Accessibility** — ARIA roles, labels, live regions, and keyboard navigation throughout

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| React Testing Library | Unit tests |
| Jest | Test runner |
| CSS Modules (plain CSS) | Styling |

---

## 📦 Getting Started

### Prerequisites

- Node.js v16 or higher
- npm v8 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/little-lemon.git

# 2. Navigate into the project
cd little-lemon

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage report
npm test -- --coverage --watchAll=false
```

### Test Coverage

| File | Tests |
|------|-------|
| `BookingForm.test.js` | Rendering, validation, interaction, accessibility |
| `validation.test.js` | All field validation rules |
| `useBooking.test.js` | Hook state, fetchAPI, submitAPI |

---

## 📁 Project Structure

```
little-lemon/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js / Header.css
│   │   ├── Footer.js / Footer.css
│   │   └── BookingForm.js / BookingForm.css
│   ├── hooks/
│   │   └── useBooking.js        # Custom hook with useReducer + fetchAPI/submitAPI
│   ├── pages/
│   │   ├── HomePage.js / HomePage.css
│   │   ├── BookingPage.js / BookingPage.css
│   │   └── ConfirmationPage.js / ConfirmationPage.css
│   ├── tests/
│   │   ├── BookingForm.test.js
│   │   ├── validation.test.js
│   │   └── useBooking.test.js
│   ├── utils/
│   │   └── validation.js        # Pure validation functions
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

---

## ♿ Accessibility

This app follows WCAG 2.1 AA guidelines:

- All form fields have associated `<label>` elements
- Error messages use `role="alert"` and `aria-live="polite"`
- Invalid fields have `aria-invalid="true"` and `aria-describedby` pointing to errors
- Navigation uses semantic `<nav>` with `aria-label`
- Skip-to-content via `id="main-content"` on `<main>`
- Mobile menu has `aria-expanded` and `aria-controls`
- All interactive elements are keyboard accessible
- Color contrast meets AA standard

---

## 🧩 Key Design Decisions

- **`useReducer`** is used in `useBooking` hook to manage available times (as required by the course)
- **`fetchAPI`** and **`submitAPI`** simulate backend responses without a real server
- Form validation runs **on blur** (live feedback) and **on submit** (full check)
- The confirmation page uses React Router `state` to pass booking data without a backend

---

## 📸 Pages

| Route | Page |
|-------|------|
| `/` | Home Page |
| `/booking` | Table Reservation Form |
| `/confirmation` | Booking Confirmation |

---

## 👨‍💻 Author

Built by **Prashik Meshram** for the Meta Front-End Developer Professional Certificate Capstone on Coursera.

---

## 📄 License

This project is for educational purposes as part of the Coursera Meta Front-End Developer Capstone.
