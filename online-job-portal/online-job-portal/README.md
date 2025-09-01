# CareerBridge — Front‑end Job Application Portal (Demo)

This is a **front‑end‑only** demo of an online job portal with:
- Landing page with search, featured jobs, and stats
- Jobs listing with filters, quick tags, and pagination
- Job detail page with highlights and share
- Application form with HTML5 validation and a toast notification

> No backend is included; data is mocked in `assets/app.js`.

## Quick start
Open `index.html` in a browser. Navigate to **Jobs** to explore listings, click a job to view details, and **Apply** to test the form (submission is simulated).

## Structure
```
index.html
jobs.html
job.html
apply.html
assets/
  styles.css
  app.js
  logo.svg
  favicon.svg
```

## Notes
- All pages are responsive and accessible (skip link, labels, aria-live for lists).
- Colors and spacing are set with CSS variables for easy theming.
- Replace the `JOBS` array with your API calls when adding a backend.