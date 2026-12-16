<p align="center">
  <img src="assets/img/logo-wordmark.svg" alt="Rekordz" width="360">
</p>

<p align="center">
  <strong>THE BUYER MANUAL</strong><br>
  Installation, configuration, Content Studio, commerce, email, operations, deployment and reference for the Rekordz Django platform.
</p>

<p align="center">
  <a href="https://rekordz.dakidarts.com"><img src="https://img.shields.io/badge/docs-rekordz.dakidarts.com-000000?style=flat-square" alt="Documentation site"></a>
  <a href="https://demo-rekordz.dakidarts.com"><img src="https://img.shields.io/badge/demo-live-000000?style=flat-square" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/Django-5.2-000000?style=flat-square" alt="Django 5.2">
  <img src="https://img.shields.io/badge/Python-3.11%2B-000000?style=flat-square" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/tests-380%2B%20passing-000000?style=flat-square" alt="Tests passing">
  <img src="https://img.shields.io/badge/chapters-9-000000?style=flat-square" alt="Nine chapters">
  <img src="https://img.shields.io/badge/screenshots-34-000000?style=flat-square" alt="34 screenshots">
  <img src="https://img.shields.io/badge/locales-6-000000?style=flat-square" alt="Six locales">
  <img src="https://img.shields.io/badge/editions-Dakidarts%20%2F%20Codester%20%2F%20Demo-000000?style=flat-square" alt="Three editions">
  <img src="https://img.shields.io/badge/license-Commercial-000000?style=flat-square" alt="Commercial license">
</p>

---

## Rekordz in one page

**Rekordz** is a complete Django 5.2 platform for an independent record label, production house and artist studio: a public site rendered through a visual Content Studio, a shop with real payment providers and webhooks, a service workspace with a client portal, a rich Email Studio, a Banner &amp; Popup Studio, a media library wired to S3 + CloudFront, and a staff console with role-based access.

This repository is the published buyer manual. Every chapter is generated from the main Rekordz checkout, every screenshot comes from the running platform, and every feature described here is implemented and covered by tests.

<p align="center">
  <img src="assets/screens/home.png" alt="Rekordz public homepage" width="100%">
  <br><sub>Public home / Rekordz print-label design system, light theme</sub>
</p>

## What ships in the platform

| Surface | What it does |
| --- | --- |
| **Content Studio** | Three-pane visual CMS editor: sections, library, presets, history, left-rail SEO &amp; sharing, page settings, responsive preview, draft autosave, page locks, revisions, diff/restore and per-language overrides for 48 section types. |
| **Email Studio** | Full-screen rich block editor with WYSIWYG text, images from the media library, columns, galleries, product cards, buttons and live preview. All transactional, notification and campaign templates are editable; published overrides replace built-in emails at send time. |
| **Banner Studio** | Curated templates for announcement bars, footer and inline strips, image/video media banners and popup dialogs. Live preview, scheduling, targeting paths, frequency caps, audience rules and telemetry. |
| **Media library** | Folders, search, trash/restore, duplicate detection, WebP variants, focal points, usage telemetry and a right-side drawer with actions. S3 + CloudFront sync, CDN invalidation and CDN-only mode. |
| **Commerce &amp; payments** | Carts, variants, coupons, tax/shipping zones, multi-currency with zero-decimal handling, orders, invoices, packing slips, digital entitlements, verified reviews, Stripe Checkout, PayPal Orders, Flutterwave v4 and signed/idempotent webhooks with refunds. |
| **Services workspace** | Inquiry → engagement → versioned proposal → milestones → private deliverables → billable time → invoices, plus a tokenized client portal with approvals and downloads. |
| **Customer account** | Rich account hub with profile photo upload, left navigation, overview stats, orders, downloads, saved addresses, notifications/preferences, security, live sessions and data export/closure. |
| **Staff console** | Overview, analytics, catalogue, pages, media, orders, service desk, support, audience, email, campaigns, banners, notifications, users, settings, license, health and audit log — themed in both dark and light modes. |
| **Platform** | Dynamic brand/theme/i18n tokens, six hand-written locales including Arabic RTL, allauth with 2FA/passkeys, role-gated console, LicenseHub editions and automated tests. |

## New in this release

- **Rich Email Studio** - same quality as the Content Studio: left-rail structure and settings, inspector, block library modal, undo/redo, device preview, WYSIWYG and HTML source, media-library image selection and live preview API.
- **Editable transactional &amp; notification emails** - 23 built-in designs seeded and publishable as overrides, plus 6 image-ready campaign starters. The template list shows a live scaled preview of every design.
- **Banner &amp; Popup Studio** - 12 curated templates including image and video banners/popups, live preview, full inspector, scheduling/analytics and public popup dialog with telemetry.
- **Media parity + CDN** - JSON API, trash/restore, replace/regenerate, usage guard, drawer telemetry, reusable picker, S3 + CloudFront sync command, invalidation and `MEDIA_CDN_ONLY` mode.
- **Studio SEO end-to-end** - canonical, OG image, meta title/description, robots, sitemap and search flags saved with drafts and rendered publicly.
- **Payments &amp; app audit** - hardened signature verification, amount/currency checks, zero-decimal refunds, webhook idempotency, portal access rules and 60+ new regression tests.
- **Redesigned account area and console sidebar** - profile photo, left-nav shell, theme-aware console sidebar with the Rekordz mark.

## Chapters

| # | Chapter | Read it for |
| --- | --- | --- |
| 01 | [Overview](index.html) | What the platform is and what ships in the box |
| 02 | [Features](features.html) | The complete product tour |
| 03 | [Installation](installation.html) | Requirements, commands and first login |
| 04 | [Configuration](configuration.html) | Brand, theme, languages, SEO, payments, providers, S3/CloudFront |
| 05 | [Content Studio](content-studio.html) | Sections, left rail, SEO, drafts, preview, revisions and publishing |
| 06 | [Commerce &amp; email](commerce-email.html) | Shop, payments, refunds, Email Studio, newsletter and campaigns |
| 07 | [Operations](operations.html) | Services, support, Banner Studio, media CDN, analytics and search |
| 08 | [Deploy &amp; licensing](deployment-licensing.html) | VPS, Nginx, editions and distribution builds |
| 09 | [Reference](reference.html) | Routes, commands, models and environment variables |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="assets/screens/studio-home.png" alt="Content Studio"><br><sub>Content Studio / three-pane editor</sub></td>
    <td width="50%"><img src="assets/screens/studio-seo.png" alt="Studio SEO panel"><br><sub>Content Studio / SEO &amp; sharing panel</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-email-list.png" alt="Email Studio templates"><br><sub>Email Studio / live template previews</sub></td>
    <td><img src="assets/screens/console-email-editor.png" alt="Email Studio editor"><br><sub>Email Studio / block editor</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-banner-editor.png" alt="Banner Studio"><br><sub>Banner Studio / templates &amp; preview</sub></td>
    <td><img src="assets/screens/console-banners.png" alt="Banners &amp; popups"><br><sub>Banner Studio / list previews</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-media.png" alt="Media library"><br><sub>Media library / telemetry drawer</sub></td>
    <td><img src="assets/screens/console-overview.png" alt="Console overview"><br><sub>Staff console / overview</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/account-overview.png" alt="Customer account hub"><br><sub>Customer account / overview</sub></td>
    <td><img src="assets/screens/account-profile.png" alt="Customer account profile"><br><sub>Customer account / profile photo &amp; details</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/projects.png" alt="Projects archive"><br><sub>Public / projects archive</sub></td>
    <td><img src="assets/screens/product-detail.png" alt="Product detail"><br><sub>Public / product detail</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-orders.png" alt="Orders console"><br><sub>Console / orders</sub></td>
    <td><img src="assets/screens/console-engagements.png" alt="Engagements console"><br><sub>Console / service workspace</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-analytics.png" alt="Analytics console"><br><sub>Console / analytics</sub></td>
    <td><img src="assets/screens/console-settings-theme.png" alt="Theme settings"><br><sub>Console / theme tokens</sub></td>
  </tr>
</table>

The complete set of 34 captures lives in [`assets/screens/`](assets/screens/).

## Repository layout

| Path | Purpose |
| --- | --- |
| `*.html` | The nine generated chapters, served as-is |
| `assets/screens/` | Screenshots captured from the running platform |
| `assets/css/`, `assets/js/`, `assets/fonts/` | Hand-written documentation styles, search, lightbox and local brand fonts |
| `assets/img/` | Logo mark, wordmark and favicon |
| `search-index.json` | Client-side search index |
| `sitemap.xml`, `robots.txt`, `_headers` | Static hosting metadata |
| `404.html` | Designed not-found page |

## Stack

- **Django 5.2** on Python 3.11–3.14
- SQLite for development, PostgreSQL for production
- Gunicorn + Nginx on `127.0.0.1:8056`
- Stripe Checkout, PayPal Orders v2, Flutterwave v4
- SMTP, SendGrid, Mailgun, Postmark, Brevo, Amazon SES
- Local media, Amazon S3 + CloudFront, or CDN-only mode
- allauth with social sign-in, TOTP, recovery codes and passkeys
- Vanilla CSS/JS — no build step, no framework, self-hosted WOFF2 fonts

## Build and refresh

The HTML is generated — **do not hand-edit it**. Page definitions live in the `PAGES` mapping and the `README` constant of `scripts/build_documentation.py` in the main Rekordz checkout, wrapped by one shared layout.

```bash
# from the main Rekordz checkout
.venv/bin/python scripts/build_documentation.py
```

Screenshots are captured from the running seeded platform with Playwright. Refresh them whenever a console, Studio, email, banner or account surface changes.

## Publishing

Static host (Cloudflare Pages or equivalent) with the repository root as the output directory, custom domain `rekordz.dakidarts.com`. Every link is relative, so the manual also works from `file://`.

```bash
git add -A && git commit -m "Refresh buyer docs" && git push
```

## Editions

| Edition | Behaviour |
| --- | --- |
| **Dakidarts** | Direct-sale edition with LicenseHub verification and a pinned Ed25519 trust anchor. Console and writes require a current certificate; public reads stay open. |
| **Codester** | Marketplace edition with the Dakidarts licensing client pruned. The Codester marketplace licence applies. |
| **Demo** | Internal read-only preview; every unsafe request is refused for every user, including the owner. |

## Related

- **Live demo:** [demo-rekordz.dakidarts.com](https://demo-rekordz.dakidarts.com)
- **Marketplace:** [Codester / Dakidarts](https://www.codester.com/dakidarts/)
- **Storefront:** [dakidarts.com](https://dakidarts.com)

## Credits

Fonts: Anton, Space Grotesk and Space Mono (SIL Open Font License), self-hosted. All screenshots, copy, covers and brand artwork are original to the Rekordz project.
