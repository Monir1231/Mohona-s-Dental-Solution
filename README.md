# Mohona's Dental Solution Center — Demo Website

Blue/white design + all functions. Demo concept — blog articles are sample content,
doctor qualifications/hours to be confirmed with the clinic.
Phone/WhatsApp: 01953-513108 · 476/C Azad Tower, 2nd Floor, D.I.T. Road, Malibagh, Dhaka
Hours: Saturday–Thursday 10 AM–9 PM, Friday closed.

## Run locally (Node.js 22.22+)
```bash
cd client
npm install
npm run dev
```
## Build for deployment
```bash
npm run build
```
Deploy `client/dist/` to Vercel/Netlify/any static host. Hash routing — no rewrites needed.

## Project structure (client/src)
```
components/
  common/    icons, badges, buttons (WhatsApp/Call/Gradient/Outline),
             SectionHeading, Reveal, OpeningHoursPill, PageHero
  cards/     ServiceCard, DoctorCard, ReviewCard, BlogCard, FaqItem, TrustCard, WhyCard
  forms/     AppointmentForm (lazy-loaded chunk)
  layout/    Navbar, Footer
sections/    Hero, AboutServices (About/Services/Implant/Doctor/WhyUs),
             SocialSections (Testimonials/Appointment/FAQ/Blog/Map)
pages/       Home (eager), InnerPages (lazy route chunk)
routes/      AppRoutes (React.lazy + Suspense per inner page)
layouts/     MainLayout (nav/footer/floating WhatsApp/sticky mobile bar)
hooks/       useOpeningStatus, useReveal (IntersectionObserver scroll reveal)
utils/       whatsapp link builder, booking preselect, openingHours logic, validation rules
constants/   icon map (data.json icon name -> component), nav links, time slots
data/        data.json — SINGLE SOURCE OF TRUTH for all clinic info
```

## Reuse for the next clinic
1. Edit `client/src/data/data.json` only: clinic name/address/phone/WhatsApp/hours/
   coordinates/rating, doctor, services, reviews, FAQs, blog, image paths/captions.
2. Replace images in `client/public/images/` (keep same filenames, or update data.json paths).
   Hero image: transparent cutout WebP works best. Other images: WebP, ~900–1200px wide.
3. Update `<title>`/meta description + hero preload in `client/index.html`.
4. No component code changes needed — everything renders from data.json.

## Performance notes
- Route-level code splitting: inner pages + booking form (react-hook-form) load on demand.
- Vendor chunks split (react / router) for long-term browser caching.
- Images: WebP, resized to display size, lazy-loaded below the fold with width/height
  (no layout shift); hero image eager + preloaded with fetchPriority high.
- Scroll reveal uses a tiny IntersectionObserver hook instead of an animation library
  at runtime. framer-motion is kept in dependencies per project owner's instruction
  (available if heavier animation is wanted later); unused images
  (hero-dentist.jpg, hero-real.jpg, implant-consult.jpg, chair-real.jpg) are also
  kept in public/images per instruction — they are not loaded by any page.

## Stack
React, Vite, Tailwind CSS (Vite plugin), React Router, Lucide React,
Framer Motion (kept, optional), React Hook Form.
