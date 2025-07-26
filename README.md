# Bistro Boss Client

Full-featured restaurant ordering, role-based dashboard, and Stripe payment frontend built with React, Vite, Tailwind CSS, DaisyUI, Firebase Auth, and TanStack Query.

## Features
- Public storefront: Home carousel, category slider, Menu showcase, and tabbed Shop ordering
- Authentication: Firebase email/password, Google OAuth, captcha verification, and JWT session persistence
- Customer dashboard: Cart management, Stripe Elements checkout, and payment history
- Admin dashboard: Revenue & order Recharts analytics, user role management, and menu CRUD

## Environment Variables
Configure Firebase and ImgBB/Stripe Vite variables in `.env.local`:
- `VITE_APIKEY`, `VITE_AUTHDOMAIN`, `VITE_PROJECTID`, `VITE_STORAGEBUCKET`, `VITE_MESSAGINGSENDERID`, `VITE_APPID`
- `VITE_IMAGE_HOSTING_KEY`, `VITE_PAYMENT_GATEWAY_PK`

## Run Locally
```bash
npm install
npm run dev
```
