# Law Firm Booking Website

A composed, editorial law firm website with real online consultation requests and a secure firm
dashboard. React + TypeScript + Vite, with Supabase for the database and sign-in.

- **For prospective and existing clients:** a typographic front page with today's office hours,
  the consultation types as a numbered index with length and fee, how a consultation works, the
  office hours and address, and a three-step request form (consultation → date and time →
  details). Requests are saved as **pending** until the firm confirms them.
- **For the firm:** an overview, appointments (confirm, complete, cancel, reschedule), services
  (the consultation types), business hours, blocked dates and firm settings, including the time
  zone.

The step-by-step guide for this template is
[Build a Law Firm Booking Website with Claude Code](https://profitstudio.app/video/law-firm-booking-website-claude-code).

## Before you publish: your state bar's advertising rules

Websites for law firms are lawyer advertising, and each state bar has its own rules. This template
is deliberately plain: it has **no attorney names, photos, bios or bar numbers, no case results,
testimonials, ratings, awards or years of experience**, and it never says "best", "expert" or
"specialist". Before you add any of these, or publish the site, check your state bar's advertising
rules (some require disclaimers, a responsible attorney's name and office address, or filing the
site for review).

The site also says, in plain text:

- in the booking section and in the box beside "How a consultation works": *"Requesting a
  consultation does not create an attorney–client relationship. Please don't include confidential
  details of your matter in this form."*
- in the notes hint: only the general topic (a lease, a will, a new business), no confidential
  details and no payment details;
- in the footer: *"Information on this website is general and is not legal advice."*

Keep these, and keep the copy to what a consultation covers — never what the law says or what
outcome to expect.

## 1. Set up Supabase

1. Create a Supabase project.
2. Create your admin user in **Authentication → Users** (email and password), and copy its **User ID**.
3. Open the **SQL Editor** and run the guide's **Full Setup SQL** for the Law Firm, with your
   User ID in place of `PASTE_YOUR_AUTH_USER_ID_HERE`. It creates the tables, the starter
   consultation types and hours, the security rules and the booking rules.
4. In **Authentication → Sign In / Providers**, turn off **Allow new users to sign up**.

Run the Full Setup SQL on a **new, empty** project only.

## 2. Run it on your computer

```bash
cp .env.example .env.local   # then paste your two values
npm install
npm run dev
```

`.env.local` needs exactly two values from **Supabase → Connect**:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_publishable_key
```

Use the **publishable** (or legacy anon) key. Never put a secret or `service_role` key in this
project: everything in a Vite build is public.

The website is at `/`. The dashboard sign-in is at `/admin`.

## 3. Deploy on Hostinger

1. Push this project to a GitHub repository.
2. In hPanel: **Websites → Create site → Web App → Import Git repository**, and choose the repository.
3. Make sure the **Framework preset** is **Vite** (build `npm run build`, output `dist`).
4. Add the two environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) and deploy.
   If you change them later, redeploy: Vite reads them at build time.
5. Open your live site, send a test request, and check that it appears in `/admin`.

`public/.htaccess` is included, so `/admin` and other pages still load after a refresh on
Apache/LiteSpeed hosting.

## How booking works

The database is the source of truth; the website follows the same rules.

- Visitors can **send** a request but never **read** bookings. Busy times come from the
  `get_booked_slots` function, which returns dates and times only.
- The database checks every request: office hours, blocked dates, the minimum notice (on the
  firm's clock, `business_settings.time_zone`), simple abuse limits, and **no overlapping
  bookings**. A request is always stored as `pending`; only the firm confirms it.
- If two people choose the same time at once, the second sees "That time was just booked" and
  picks another time, without losing what they typed.
- Dates and times are shown exactly as stored, in the firm's time zone.

## Customize

| What | Where |
| --- | --- |
| Firm name (`business_settings.business_name`, labelled **Firm name**), phone, email, address, time zone, slot interval, notice | Dashboard → **Firm settings** |
| Consultation types, fees, lengths (a fee of 0 shows as "No fee") | Dashboard → **Services** |
| Office hours and closed days | Dashboard → **Business hours** and **Blocked dates** |
| Headline, deck, "How a consultation works", confidentiality and footer lines | `src/config.ts` (`COPY`) |
| The photograph | `public/images` and `src/data/images.ts` (shown in black and white) |
| Colors and fonts | `tailwind.config.js` and `index.html` |
| Currency, locale, how many days can be booked | `src/config.ts` (`SITE`) |

The headline names family, estate, business and real estate matters because the starter
consultation types do; if you change your consultation types, change the headline with them. The
Initial Consultation is always listed first. The monogram is made from two initials of the firm
name.

Keep the copy honest: don't add reviews, ratings, awards, credentials, results or statistics.

## Privacy

The request form collects a name, an email address, a phone number and an optional note on the
general topic, and asks people not to include confidential details of their matter or payment
details. Nothing in this project makes a website compliant with privacy or professional-conduct
rules on its own; check what your firm needs, including Supabase's own terms.

## Troubleshooting

**"Online booking isn't set up yet."** The Full Setup SQL hasn't been run in this Supabase project
yet, the two environment variables point to another project, or the firm's time zone isn't valid.
Check the values first, then the SQL, then **Firm settings → Time zone**.

**"Online booking needs a database update."** This project was created with an earlier version of
the setup SQL. The Full Setup SQL is for a new, empty project; on an existing project it stops at
the first table that already exists.
- A site that isn't live yet: create a new Supabase project, run the latest Full Setup SQL, and
  update the two environment variables.
- A live site with real bookings: don't delete anything; contact Profit Studio support at
  https://profitstudio.app/support for help updating the existing database.

**"You are signed in, but you are not authorized as an admin."** Your user's id isn't in the
`admin_users` table. Add it in the SQL Editor:
`insert into admin_users (user_id) values ('your-user-id');`

**"This website isn't connected to its database yet."** The production build has no Supabase
values. Add both environment variables in your hosting settings and redeploy.

## Photography

The photo is used under the [Unsplash License](https://unsplash.com/license) (free for commercial
use). Thank you to the photographer:

- Meeting room (the wide band below the consultation types): [Benjamin Child](https://unsplash.com/photos/oval-brown-wooden-conference-table-and-chairs-inside-conference-room-GWe0dlVD9e0)

It is cropped, resized and shown in black and white. It is not a photo of any firm using this
template.
