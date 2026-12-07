# Changes (GIGW quick fixes)

Bugs
- splash-screen.tsx: removed stray `aria-label=` / `alt=` lines that rendered as visible text; splash is now decorative (aria-hidden), skipped for reduced-motion users and repeat visits in a session.
- Footer: email is now a mailto link, phone a tel link; renamed `emailPending` to `email`; "Last Updated" now shows a date.
- Content: "Forensic Science Laboratory Delhi" corrected to Central Forensic Science Laboratory, Hyderabad (en/hi/te); spelling fixes; footer brand no longer plural; "website concept" removed from meta descriptions.
- Deleted app/backup_globals.css (4,119 lines, unused).

Added
- lib/site-config.ts: one place for email, phone, last-reviewed date, site URL.
- Skip-to-main-content link, `id="main-content"` on <main>, visible focus outline.
- Text size: decrease / reset / increase (14-22px).
- components/layout/external-link.tsx: marks links that leave the site; used in footer and Important Links.
- Policy pages at /policies/<slug>: privacy, terms, copyright, hyperlinking, security, accessibility statement, screen reader access, help (data/policies.ts). Linked from the footer with a National Portal link.
- /feedback page with labelled form (currently opens the visitor's mail app).
- app/sitemap.ts and app/robots.ts (set NEXT_PUBLIC_SITE_URL).

To do by CFSL
- Update `lastReviewed` in lib/site-config.ts whenever content changes.
- Web Information Manager must approve the policy text.
- Replace the mailto feedback form with a real endpoint.
- Policy pages are English only; Hindi/Telugu translations still needed.
