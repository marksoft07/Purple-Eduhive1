# Purple Eduhive International Institute — Official Website

Official website and secure admin CMS for **Purple Eduhive International Institute**, Tiruchirappalli (Trichy), Tamil Nadu, India.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Supabase** (PostgreSQL, Auth, Storage).

---

## Pages & Features

### Public Pages
- `/` — Full 12-section homepage (Hero, About, Featured Courses, Montessori Teacher Training, Child Psychology collaboration with Mind Harbour Mental Health Studio, Autism & ADHD Coaching, Why Choose Us, Learning Environment Gallery with Lightbox, Testimonials, FAQs, Final CTA).
- `/about` — Institute story, `Practice | Progress | Power` philosophy, leadership & collaboration details.
- `/courses` — All published courses & programmes.
- `/courses/[slug]` — Individual course detail pages with learning objectives, audience, curriculum modules, fee details, FAQs, structured `Course` JSON-LD, and embedded enquiry form.
- `/montessori-training` — Dedicated Montessori Teacher Training landing page.
- `/child-psychology` — Collaborative Child Psychology & Development overview with pathway comparison table.
- `/autism-adhd-coaching` — Respectful, non-stigmatising Autism & ADHD awareness and educational coaching page with clear educational-vs-clinical scope notice.
- `/gallery` — Filterable gallery with keyboard-accessible lightbox preview.
- `/contact` — Admission enquiry form, click-to-call (`+91 93633 46212`), WhatsApp pre-filled enquiry, and Google Maps embed.

### Secure Admin Dashboard (`/admin`)
- `/admin/login` — Supabase Auth sign-in (checks `app_metadata.role === 'admin'`).
- `/admin` — Overview metrics and recent enquiries.
- `/admin/courses` — Add, edit, delete courses; modify fees (`₹`), durations, descriptions, objectives, images, and visibility.
- `/admin/enquiries` — Filter, update status (`new`, `contacted`, `enrolled`, `archived`), delete, and reply via Call/WhatsApp.
- `/admin/gallery` — Upload real institute photographs to Supabase Storage and manage gallery items.
- `/admin/testimonials` — Publish verified testimonials (distinguished from development sample placeholders).
- `/admin/faqs` — Add and manage editable FAQ entries.
- `/admin/settings` — Edit homepage headlines/copy, address, phone, WhatsApp message, email, social media links, Google Maps embed URL, mentor/partner names, and Mind Harbour partner logo.

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: Before connecting Supabase, the public website gracefully renders using the verified institute defaults in `src/lib/default-data.ts`. Enquiry database saving and `/admin` sign-in activate as soon as Supabase credentials are configured in `.env.local`.

---

## Environment Variables

Copy `.env.example` to `.env.local` and supply:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical website URL (e.g. `https://purpleeduhive.com`). Used for sitemap, robots.txt, and Open Graph. |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (DB/Auth) | Your Supabase project URL (`Project Settings → API`). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (DB/Auth) | Your Supabase publishable/anon key (safe for browser). |
| `NEXT_PUBLIC_HIDE_SAMPLE_TESTIMONIALS` | Optional | Set to `true` in production to hide clearly marked sample placeholder testimonials until verified testimonials are added. |

**Security note:** Never expose a `service_role` key with a `NEXT_PUBLIC_` prefix or commit `.env.local` to git.

---

## Supabase Database & Storage Setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run the complete migration file:
   ```
   supabase/migrations/20261229000000_initial_schema.sql
   ```
   This creates:
   - Tables: `courses`, `enquiries`, `gallery_items`, `testimonials`, `faqs`, `site_settings`
   - Row-Level Security (RLS) policies on every table (public read for published content, public insert-only for enquiries, admin-only read/write via `app_metadata.role = 'admin'`)
   - Public storage bucket `institute-media` with admin-only upload/update/delete policies
   - Initial verified seed data (no invented emails, social links, awards, or Montessori fees)

3. Create your Admin user in **Authentication → Users → Add User** (with email and strong password).
4. Grant admin access securely by setting `app_metadata` (never `user_metadata`!) in the Supabase **SQL Editor**:
   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'YOUR_ADMIN_EMAIL@EXAMPLE.COM';
   ```
5. Sign in at `/admin/login`.

---

## Replacing Placeholder Assets & Verifying Fees

- **Institute logo:** `public/images/purple-eduhive-logo.jpeg` (already integrated from the supplied logo file).
- **Mind Harbour logo:** Upload via `/admin/settings` → *Mind Harbour Partner Logo*.
- **Gallery & course photos:** Editorial placeholder imagery is stored in `public/images/`. Upload real institute photographs anytime through `/admin/gallery` and `/admin/courses`.
- **Course fees:** Verify final approved fees before publishing (`₹5,999`, `₹14,999`, `₹34,999` currently seeded as editable defaults). Montessori Teacher Training fee, duration, and batch details remain editable until approved.
- **Email & social media links:** Left blank by default (no invented values). Add real email/URLs in `/admin/settings`.
- **Testimonials:** Seeded entries are explicitly labelled as development sample placeholders. Replace them with permission-granted student/parent feedback or set `NEXT_PUBLIC_HIDE_SAMPLE_TESTIMONIALS=true`.

---

## SEO Features

- Unique metadata titles & descriptions per route
- Open Graph social sharing metadata
- Dynamic XML sitemap (`/sitemap.xml`) including published courses
- `/robots.txt` disallowing `/admin` and `/api`
- `EducationalOrganization` + `LocalBusiness` JSON-LD on root layout
- `Course` JSON-LD on every `/courses/[slug]` page

---

## Deployment

### Vercel (Recommended)
1. Push the repository to GitHub/GitLab.
2. Import into Vercel.
3. Add environment variables from `.env.example` in Project Settings.
4. Deploy.

### Netlify
A ready-to-use `netlify.toml` is included in the repository root.
1. Connect the repo in Netlify.
2. Set environment variables in Site Configuration.
3. Deploy.

---

## Ethical Scope Note

Purple Eduhive International Institute provides educational training, awareness and coaching support. Programmes do not diagnose, cure, or medically treat Autism, ADHD, or clinical mental health conditions, and do not substitute for care by qualified clinical professionals.
