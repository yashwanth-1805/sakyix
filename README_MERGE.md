# SAKYIX (merged: intro + login + student dashboard)

Routes
- `/`                Intro animation and login (src/login/LoginPage.tsx)
- `/register`        3-step registration (src/login/Register.tsx)
- `/forgot-password` Password reset request (UI only)
- `/terms`, `/privacy` Draft legal text (have a lawyer review)
- `/app/*`           Student dashboard (src/dashboard/), one file per page in src/dashboard/pages/

Flow
- Sign in opens `/app`. Logout returns to `/`.
- Sign in is a placeholder: no credentials are checked. A session flag
  (`sakyix.signedIn`, in App.tsx) only stops direct visits to `/app`.
  Replace it with real authentication when the backend exists.

Run
    pnpm install     (or: npm install)
    pnpm dev         (or: npm run dev)
    pnpm build

Notes
- All dashboard data is sample data in src/dashboard/data/.
- Logo files: public/sakyix-logo.jpg (login) and
  src/dashboard/assets/logo.png (dashboard). Same image; swap both when a
  transparent logo is ready.
- Profile photo: src/dashboard/assets/profile.jpg.
- Do not commit node_modules (see .gitignore).

Frontend-only behaviour (replace when the backend exists)
- Registration, Edit profile, connections, saved items, joined groups,
  registered events, notification state, theme and sidebar state are saved
  in this browser's localStorage (helpers: src/dashboard/lib/profile.ts and
  src/dashboard/hooks.ts). Passwords are never stored.
- Shared data shapes: src/dashboard/types.ts.
- Brand colours are tokens in src/index.css (@theme) and are used by both the
  login page (Tailwind utilities) and the dashboard (CSS variables).
- Logo: public/sakyix-logo.png (transparent) and src/dashboard/assets/logo.png.
- Not done on purpose (backend work): real login, database, verification
  review, payments, real Google sign-in.

Dates and demo payment
- Sample dates are built from today's date (src/dashboard/lib/dates.ts) and refresh
  when the day changes (useToday in src/dashboard/hooks.ts).
- Booking a mentor now has a DEMO payment step (src/dashboard/pages/BookingModal.tsx):
  UPI, Card or Net banking, then a receipt saved in localStorage ("sakyix.payments").
  No money moves. Replace pay() with Razorpay or Cashfree once the backend can
  create and verify orders. Prices (Rs 299 / Rs 499) are sample values.
