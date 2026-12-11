# Udaan Education Consultancy

Premium counselling website for undergraduate, postgraduate, online and distance education. The public site collects admission enquiries. Staff manage courses, verified universities, applications and follow-up from a protected dashboard.

Tagline: **Your Education, Our Guidance.**

## Stack

- React, Vite, TypeScript and Tailwind CSS
- shadcn-style UI primitives, Framer Motion and Lucide icons
- React Hook Form and Zod
- Supabase Authentication, Postgres, Row Level Security and private Storage
- WhatsApp click-to-chat, optional email notifications and Google Analytics

## Local preview

```bash
npm install
npm run dev
```

Without Supabase keys, the site runs in a local preview:

- Course pages and FAQs use the built-in catalogue.
- Vocational programmes from Sikkim Skill University’s public page are included. The university itself stays unpublished until you verify the partnership.
- Enquiry forms save only in this browser.
- The admin sign-in page offers **Review dashboard with local preview data**. That button exists only in development.

Do not deploy the preview mode. A production build will not save enquiries or open the dashboard until Supabase is configured.

## Production setup

1. Create a Supabase project.
2. In the SQL editor, run `supabase/migrations/001_initial.sql`, then `002_vocational.sql`, then `003_programmes.sql`.
3. Run `supabase/seed.sql`, then `supabase/seed-vocational.sql`, then `supabase/seed-fees.sql`. This publishes the course catalogue, the vocational programmes, and the 1 July 2025 fee-structure programmes. The university record stays unpublished until you verify the partnership. It does not create a phone number.
4. In Authentication, turn off public sign-ups if the dashboard should stay private.
5. Create the first staff user. The database trigger makes that first profile an admin. Later users are created as students until an admin changes the role under **Counsellors**.
6. Copy `.env.example` to `.env` and set:

```bash
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
VITE_SITE_URL=https://your-domain.example
```

Use the anon key only. The service-role key stays in Supabase and, if you enable email, in the edge function environment.

7. Replace `https://www.udaaneducation.example` in `public/robots.txt` and `public/sitemap.xml` with the live domain.
8. In the dashboard, add the real email, phone, address and WhatsApp number. WhatsApp buttons stay hidden until a valid number is saved.
9. Add a university only after you can describe how the partnership or authorised admission facilitation was verified. The public site shows it only when the status is **Verified** and **Publish** is turned on.

```bash
npm run build
npm run preview
```

## Roles

| Role | Access |
| --- | --- |
| Admin | Full dashboard, including courses, universities, content and staff roles |
| Counsellor | Enquiries, notes, applications, documents and CSV export |
| Viewer | Read-only dashboard |
| Student | No dashboard. Public tracking uses a reference plus the mobile number on the enquiry |

Students cannot list other people’s applications. Tracking goes through the `track_progress` database function, which returns a status only when both values match.

## Email notifications

New enquiries always create an in-dashboard notification. Email is optional:

```bash
supabase functions deploy notify-enquiry
supabase secrets set RESEND_API_KEY=your_key NOTIFY_FROM_EMAIL="Udaan <admissions@your-domain.example>"
```

Set the recipient under **Website content → Admin notification email**.

## What the site will not invent

- Student counts, placement rates or university affiliations
- Partnerships, approvals or accreditations. Sikkim Skill University’s vocational programmes are listed from its public page, and the university card stays hidden until the partnership is verified
- A contact number or WhatsApp number
- Testimonials presented as real reviews. Sample quotes are labelled and cannot be published

Admission copy states that eligibility is decided by the university. The consultancy does not guarantee admission or offer retrospective degrees.

Have a lawyer review the privacy, terms and disclaimer pages before launch.
