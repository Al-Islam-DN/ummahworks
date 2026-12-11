# UmmahWorks

**Jobs, businesses, and barakah for the Ummah.**

UmmahWorks is an original Muslim careers and business platform by **Al-Islam MD (Muslim Developers)**, inspired by the idea of prayer-friendly job boards but with its own name, emerald-and-gold design, copy, and extra features. It is not affiliated with or copied from MuslimCareer.

## Run locally

No build step. Either open `index.html` in a browser, or serve the folder:

```bash
cd ~/workspace/ummahworks
python3 -m http.server 8000
# then open http://localhost:8000
```

## What's inside (first version)

- **Hero search** — keyword + location/category, filters the jobs board.
- **Jobs board** — category, work type (Remote / Hybrid / On-site), and prayer-friendly benefit filters (Jumu'ah time, Prayer breaks, Eid off, Halal workplace), search, sort, Save jobs, and a job detail modal with an application form.
- **Companies** — Al-Islam MD as the real featured company, plus clearly labeled sample profiles.
- **Products & Deals** — Al-Islam MD's real offers and prices ($100 subdomain website, $125 real-domain website, $50 Webskill Course, $50–$100+ Hifz/Madrasah/School websites, $100–$125 nonprofit, +$25 Play Store publishing add-on, $25–$100+ updates).
- **Business Directory** — searchable/filterable masjids, madrasahs, schools, shops, developers/freelancers, nonprofits, plus real Al-Islam MD and Al-Quran Al Ghani listings.
- **Events & Courses** — real Developing Webskill Course ($50) plus labeled sample events.
- **Resume builder** — form with prayer-friendly preferences, live preview, draft saved in the browser, print / save-as-PDF.
- **Post a Job / Add a Company** — validated forms that save locally and appear immediately as **Pending review**.
- **Saved jobs count, job alerts signup, community success stories (labeled Sample), FAQ, employer CTA.**
- **Accessibility** — labels on all fields, visible focus states, Esc closes the modal, aria-live result counts, skip link, responsive mobile layout with collapsible nav.

## Honest limits of this version

- Front-end only: no accounts, no shared database, no email sending, no payments yet.
- Saved jobs, applications, resume drafts, alerts, and pending postings live in **this browser's localStorage** only.
- Sample jobs/companies/events/stories are clearly labeled **Sample** and exist so every feature can be tested before real listings arrive. Al-Islam MD offers/prices and the Webskill Course are real.
- Not deployed yet.

## Deploy to GitHub Pages (planned, not yet pushed)

Dawud chose a GitHub subdomain. Expected live URL: **https://al-islam-dn.github.io/ummahworks/**
(repo `ummahworks` under the `Al-Islam-DN` organization). The site uses relative asset paths only and includes `.nojekyll`, so it works from that subpath.

Steps, after Dawud approves the push/deploy:

1. Create a public repo named `ummahworks` under the Al-Islam-DN org.
2. Push `index.html`, `styles.css`, `app.js`, `README.md`, and `.nojekyll` to the `main` branch root.
3. In repo Settings → Pages, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. Wait for the Pages build, then open https://al-islam-dn.github.io/ummahworks/ and verify jobs, filters, save/apply, resume, and post-a-job on desktop and phone.
5. Future updates: push to `main`; Pages republishes automatically. Bump a cache query on `styles.css`/`app.js` if a stale copy is seen.

## Next steps

1. Deploy free to GitHub Pages as above, then add a custom domain when ready.
2. Add Supabase accounts + database (job seekers, employers, companies, jobs, applications, directory, events) with row-level security.
3. Add moderation/approval for jobs and companies, verified badges, and work-email verification.
4. Add real email job alerts and application notifications.
5. Add payments for featured jobs/company sponsorships once a payment method is ready.
6. Replace sample listings with real masjids, madrasahs, schools, shops, and employers.

## Links

- Al-Islam MD: https://al-islam-md.netlify.app
- Al-Islam MD main site: https://business-1-phi.vercel.app
- Al-Quran Al Ghani (free): https://al-quran-al-ghani.vercel.app
