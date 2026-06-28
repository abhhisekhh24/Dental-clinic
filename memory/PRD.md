# Janata Dental Clinic — PRD

## Problem Statement
"Act as a full stack developer and create a dental clinic website name (Janata dental clinic) provide services like appointment booking etc"

## Clinic Info
- Address: Military line Main road, Baidiya Nath Pur, Brahmapur, Odisha 760001
- Phone: 081093 89054
- Hours: Mon–Sat, 9 AM – 2 PM, 5 PM – 9 PM

## Architecture
- Backend: FastAPI + MongoDB (motor) + JWT auth (bcrypt + PyJWT)
- Frontend: React 19 + React Router v7 + Tailwind + Shadcn UI + sonner
- Design: Organic & Earthy palette (Sage, Beige, Terracotta) · Cormorant Garamond + Outfit fonts

## User Personas
1. **Patients** — visitors looking for trusted dental care; submit appointment requests
2. **Clinic Admin** — reviews/confirms appointments via private dashboard

## Core Requirements (static)
- Marketing site (Home with Hero, Services, About, Team, Reviews, Contact, Booking)
- Public appointment-booking form (name, phone, email, service, date, time, message)
- JWT-protected Admin Login + Dashboard (stats, filter by status, change status, delete)
- Brand: Janata Dental Clinic, Brahmapur

## Implemented (as of 2026-02)
- ✅ FastAPI backend with `/api/auth/login|logout|me`, `/api/appointments`, `/api/admin/appointments`, `/api/admin/stats`
- ✅ Admin auto-seeded from env on startup (admin@janatadental.com / admin123)
- ✅ Public landing page with Hero, Services, About, Team, Testimonials, Contact + Booking form
- ✅ Admin dashboard with stats cards, filter, status updates, delete
- ✅ Responsive design + sticky glass navbar + dark footer
- ✅ Shadcn Calendar + Select + Sonner toasts
- ✅ data-testid coverage across all interactive elements

## Backlog (P1/P2)
- P1: Email/SMS confirmation when appointment is created (Resend/Twilio)
- P1: Admin notifications panel + sortable table
- P2: Patient login + self-serve reschedule
- P2: Embed Google Maps in contact section
- P2: Multi-language (Odia/Hindi/English) toggle
- P2: Blog/Articles section, Gallery section
- P2: WhatsApp click-to-chat integration

## Next Tasks
- Connect email confirmations
- Replace placeholder team photos with actual clinic photos when provided by user
- Add WhatsApp floating CTA
