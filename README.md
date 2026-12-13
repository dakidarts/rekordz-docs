<p align="center">
  <img src="assets/img/logo-mark.svg" alt="Rekordz" width="88" height="88">
</p>

<p align="center">
  <strong>REKORDZ / BUYER MANUAL</strong><br>
  The published documentation site for the Rekordz Django platform.
</p>

<p align="center">
  <a href="https://rekordz.dakidarts.com"><img src="https://img.shields.io/badge/docs-rekordz.dakidarts.com-000000?style=flat-square" alt="Documentation site"></a>
  <img src="https://img.shields.io/badge/Django-5.2-000000?style=flat-square" alt="Django 5.2">
  <img src="https://img.shields.io/badge/Python-3.11%2B-000000?style=flat-square" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/chapters-9-000000?style=flat-square" alt="Nine chapters">
  <img src="https://img.shields.io/badge/screenshots-28-000000?style=flat-square" alt="28 screenshots">
  <img src="https://img.shields.io/badge/locales-6-000000?style=flat-square" alt="Six locales">
  <img src="https://img.shields.io/badge/editions-Dakidarts%20%2F%20Codester%20%2F%20Demo-000000?style=flat-square" alt="Three editions">
</p>

---

Static HTML manual for the Rekordz platform - an independent record label,
production house and artist studio built on Django 5.2. It covers installation,
configuration, the Content Studio, commerce and email, operations, deployment
and licensing, and a full reference.

Published at **[rekordz.dakidarts.com](https://rekordz.dakidarts.com)**.

![Rekordz public homepage](assets/screens/home.png)

## What is in this repository

| Path | Purpose |
| --- | --- |
| `*.html` | The nine generated chapters, served as-is |
| `assets/screens/` | Screenshots captured from the running platform |
| `assets/css/`, `assets/js/`, `assets/fonts/` | Hand-written site styles, search and the local brand fonts |
| `search-index.json` | Client-side search index |
| `sitemap.xml`, `robots.txt`, `_headers` | Static hosting metadata |
| `404.html` | Designed not-found page |

## Chapters

| # | Chapter | Read it for |
| --- | --- | --- |
| 01 | [Overview](index.html) | What the platform is and what ships in the box |
| 02 | [Features](features.html) | The complete product tour |
| 03 | [Installation](installation.html) | Requirements, commands and first login |
| 04 | [Configuration](configuration.html) | Brand, theme, languages, providers and payments |
| 05 | [Content Studio](content-studio.html) | Sections, drafts, preview, revisions and publishing |
| 06 | [Commerce & email](commerce-email.html) | Shop, orders, refunds, newsletter and campaigns |
| 07 | [Operations](operations.html) | Services, support, banners, analytics and media |
| 08 | [Deploy & licensing](deployment-licensing.html) | VPS, Nginx, editions and distribution builds |
| 09 | [Reference](reference.html) | Routes, commands, models and environment variables |

## Screens

<table>
  <tr>
    <td width="50%"><img src="assets/screens/studio-home.png" alt="Content Studio"><br><sub>Content Studio / three-pane editor</sub></td>
    <td width="50%"><img src="assets/screens/console-overview.png" alt="Console overview"><br><sub>Staff console / overview</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/projects.png" alt="Projects archive"><br><sub>Projects archive</sub></td>
    <td><img src="assets/screens/project-detail.png" alt="Release detail"><br><sub>Release detail</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/shop.png" alt="Shop"><br><sub>Shop archive</sub></td>
    <td><img src="assets/screens/product-detail.png" alt="Product detail"><br><sub>Product detail</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-orders.png" alt="Orders"><br><sub>Orders console</sub></td>
    <td><img src="assets/screens/console-engagements.png" alt="Engagements"><br><sub>Service workspace</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-analytics.png" alt="Analytics"><br><sub>Analytics</sub></td>
    <td><img src="assets/screens/console-media.png" alt="Media library"><br><sub>Media library</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-settings-theme.png" alt="Theme settings"><br><sub>Theme tokens</sub></td>
    <td><img src="assets/screens/console-settings-payments.png" alt="Payment settings"><br><sub>Payment providers</sub></td>
  </tr>
</table>

The full set lives in [`assets/screens/`](assets/screens/).

## Build

The HTML is generated - **do not hand-edit it**. Page definitions live in the
`PAGES` mapping of `scripts/build_documentation.py` in the main Rekordz
checkout, wrapped by one shared layout.

```bash
# from the main Rekordz checkout
.venv/bin/python scripts/build_documentation.py
```

Screenshots are captured from the running app with Playwright. Refresh them
whenever their source surface changes.

## Publishing

Static host (Cloudflare Pages or equivalent) with the repository root as the
output directory, custom domain `rekordz.dakidarts.com`. Every link is relative,
so the site also works from `file://`.

```bash
git add -A && git commit -m "Refresh buyer docs" && git push
```

## Related

- Marketplace: [Codester / Dakidarts](https://www.codester.com/dakidarts/)
- Storefront: [dakidarts.com](https://dakidarts.com)
- Live demo: [demo-rekordz.dakidarts.com](https://demo-rekordz.dakidarts.com)

## Credits

Fonts: Anton, Space Grotesk and Space Mono (SIL Open Font License), self-hosted.
All screenshots, copy and brand artwork are original to the Rekordz project.
