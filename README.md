# TrackMySpend Frontend

React + Vite single-page application for TrackMySpend.

- **Live App:** https://track-my-spend-frontend-five.vercel.app

## Technologies Used

- **Core:** React 19, Vite 6, React Router DOM 7
- **Styling & UI:** Tailwind CSS, Framer Motion, Lucide React, React Icons, `react-type-animation`
- **Networking & Data:** Axios, Chart.js (`react-chartjs-2`), `react-toastify`
- **OCR & Export:** `tesseract.js` (client-side fallback), `html2pdf.js`

## Installation and Startup

```bash
cd TrackMySpend-Frontend
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Environment Configuration

Copy [`.env.example`](.env.example) to `.env` if you want to enable Web Push notifications:

- `VITE_VAPID_PUBLIC_KEY` — Public VAPID key matching the backend's `VAPID_PUBLIC_KEY` (used in `src/utils/subscibeTopush.js`).

Client-side routes and Vercel SPA rewrites are configured in [`vercel.json`](vercel.json) (`/(.*) -> /index.html`).

## Main Application Structure

```text
TrackMySpend-Frontend/
├── index.html                  # App title and favicon (public/logo.png)
├── public/                     # Static assets (logo, service worker)
├── vercel.json                 # SPA fallback rewrite rules
├── vite.config.js              # Vite + React plugin config
└── src/
    ├── main.jsx                # Axios auth/401 interceptors + preload error recovery
    ├── App.jsx                 # Routes, ProtectedRoute, GuestRoute, ErrorBoundary, lazyWithRetry
    ├── pages/
    │   ├── Landing.jsx         # Public landing page
    │   ├── Signin.jsx          # User sign-in page
    │   ├── Signup.jsx          # User sign-up page
    │   ├── Dashboard.jsx       # Overview totals, charts, recent transactions
    │   ├── Income.jsx          # Income management page
    │   ├── Expense.jsx         # Expense management page
    │   ├── Budget.jsx          # Budget allocation and monthly progress
    │   ├── Report.jsx          # Report selector (Monthly, Yearly, Total)
    │   ├── RepAnalysis.jsx     # Report visualization & PDF export
    │   └── OCRupload.jsx       # Receipt/screenshot OCR upload & form auto-fill
    ├── components/             # Reusable modals, lists, charts, navbar, hover sidebar
    └── utils/
        ├── auth.js             # sessionStorage JWT management and expiry validation
        ├── OCRParser.js        # Client-side fallback receipt text parser
        ├── reportMonth.js      # Month/Year formatting and dropdown helpers
        └── subscibeTopush.js   # Web Push subscription helper
```

## Backend API Connection Configuration

- API requests in `src/pages/` and `src/components/` target the deployed backend URL `https://trackmyspendapi-tl4h.onrender.com`.
- `src/main.jsx` configures global Axios interceptors:
  - **Request interceptor:** Reads the JWT from `sessionStorage` via `getStoredToken()` (`src/utils/auth.js`) and attaches `Authorization: Bearer <token>`.
  - **Response interceptor:** Clears stored session state and redirects to `/signin` whenever a protected API call returns `401`.
- For local backend testing, update the API base URL in the frontend request calls or point them to `http://localhost:8000` (allowed by `TrackMySpendAPI/main.js` CORS configuration).
