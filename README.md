# Rabeeh CK — Premium Portfolio

A luxury, Awwwards-style portfolio built with **React + Vite + Tailwind CSS + Framer Motion + GSAP + Lenis**.

Matte black (`#090909`) background, deep red (`#E50914`) accent, glassmorphism UI, custom cursor, smooth scroll, and scroll-triggered animations throughout.

## ✨ Features

- Fullscreen hero with typing effect, animated gradient, floating shapes, mouse glow
- Glassmorphism navbar with smooth-scroll anchor links
- Animated About section with counters
- Luxury service cards with gradient borders
- Masonry portfolio gallery with category filtering
- GSAP scroll-triggered animated skill bars
- Auto-rotating testimonial carousel
- Contact section with form, WhatsApp, email, and socials
- Loading screen, custom cursor, scroll progress bar, button ripple effect
- Fully responsive (mobile / tablet / desktop)
- Respects `prefers-reduced-motion`

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## 🎨 Customize

| What | Where |
|---|---|
| Colors / theme tokens | `tailwind.config.js` |
| Fonts | `index.html` (Google Fonts link) + `tailwind.config.js` `fontFamily` |
| Hero copy | `src/components/Hero.jsx` |
| About text & stats | `src/components/About.jsx` |
| Services | `src/data/services.js` |
| Portfolio projects | `src/data/projects.js` (replace `image` URLs with your own work) |
| Skills & levels | `src/data/skills.js` |
| Testimonials | `src/data/testimonials.js` |
| Contact info / socials | `src/components/Contact.jsx` (phone, email, social links) |
| Footer | `src/components/Footer.jsx` |

## 📬 Contact form

The form in `src/components/Contact.jsx` currently simulates a submission. Wire the `handleSubmit` function to a service like [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com), or your own API route to actually send messages.

## 📁 Structure

```
src/
  components/     → all UI sections & premium features
  data/           → content (projects, skills, services, testimonials)
  hooks/          → useLenis (smooth scroll), useRipple (button ripple)
  index.css       → Tailwind layers + glass/cursor/utility CSS
  App.jsx         → composes the page
  main.jsx        → React entry point
```

## 🛠 Tech Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (entrance & scroll animations, page transitions)
- GSAP + ScrollTrigger (skill bar fill animations)
- Lenis (smooth scrolling, synced to GSAP ticker)
- React Icons (Heroicons2 + Font Awesome)

---
© 2026 Rabeeh CK
