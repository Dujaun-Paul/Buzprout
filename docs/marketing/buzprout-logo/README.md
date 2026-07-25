# Buzprout logo — exportable assets

Matches the site brand: Onest wordmark, navy `#0b1f2a`, green accent `#1b7a4a` on **Buz**.

## Files

| File | Use |
|------|-----|
| `logo-icon.svg` | Square icon (512 viewBox), scalable |
| `logo-wordmark.svg` | Wordmark only (needs Onest where used) |
| `exports/buzprout-wordmark.png` | Wordmark, transparent — carousels, light backgrounds |
| `exports/buzprout-wordmark-white.png` | Wordmark, transparent — dark backgrounds |
| `exports/buzprout-icon-512.png` | App icon / profile image |
| `exports/buzprout-icon-128.png` | Small icon |
| `exports/buzprout-lockup.png` | Icon + wordmark horizontal |

## Re-export PNGs

```bash
cd docs/marketing/buzprout-logo
node export-logo.mjs
```

Requires Playwright (same as salon carousel export). PNGs export at 2× device scale for crisp output.

## Site favicon

The live site icon lives at [`public/favicon.svg`](../../../public/favicon.svg) — same “B” on navy tile, slightly different green in dark mode.
