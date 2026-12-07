# osamawehbi.github.io

Personal site. Plain HTML/CSS/JS: no build step, no dependencies, no third-party requests, no backend.

## Editing
All content lives in **`content.js`**. Stats, filters, BibTeX and the research pipeline are generated from it.

- **Publications:** published papers, plus papers under review **only once they are public on arXiv**
  (`status: "review"` with an `arxiv` link). `content.js` is public in the repo, so never put a manuscript
  that is not on arXiv in it, not even commented out.
- **CV:** `assets/Osama_Wehbi_CV.pdf`, built from `cv-source/Osama_Wehbi_CV.tex`
  (`pdflatex Osama_Wehbi_CV.tex`, run twice, then copy the PDF into `assets/`). Keep it public-safe:
  no phone number, and under-review papers only once they are on arXiv (same rule as `content.js`).
- **Photo:** `assets/me.webp` (640×640, metadata stripped). Social preview: `assets/og.jpg` (1200×630).
  Always strip EXIF/GPS from any new photo before committing.
- **Colours:** `--accent` / `--accent-2` at the top of `styles.css`.
- **Caching:** GitHub Pages caches files for 10 minutes. `loader.js` fetches `content.js` and `main.js`
  with a fresh `?v=` tag on each visit, so content edits show up right away. `styles.css`, images and the
  CV PDF can still take up to 10 minutes (or press Ctrl+F5).
- After a content update, bump `<lastmod>` in `sitemap.xml`. Renew `Expires` in `.well-known/security.txt` yearly.

Preview locally: `python -m http.server 8765` in this folder, then open http://localhost:8765
(opening `index.html` from disk works too).

## Deploy (GitHub Pages)
1. Create a public repo named **`OsamaWehbi.github.io`**.
2. Push these files to `main`.
3. Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
4. Settings → Pages → tick **Enforce HTTPS**.
5. Recommended repo hardening: protect `main` (Settings → Branches), turn on 2FA for your GitHub account,
   and turn on Dependabot/secret scanning (Settings → Code security). The account is the real attack surface:
   whoever can push to this repo controls the site.

## Security model
| Layer | What it does |
|---|---|
| Content-Security-Policy (meta) | `default-src 'none'`, scripts/styles only from this site; no inline code, no third parties, no `fetch`, no forms, no frames, no `<base>` hijack |
| No inline JS/CSS | Theme bootstrap lives in `theme.js`, so CSP never needs `'unsafe-inline'` |
| Output escaping | Every content field is HTML-escaped by default |
| HTML allowlist sanitizer | Rich-text fields (bio, news, descriptions) keep only `b i u em strong br code sup sub a`; all attributes stripped |
| URL allowlist | Links/images only `https:`, `http:`, `mailto:`, same-site paths or `#anchors`; `javascript:`, `data:`, protocol-relative refused |
| External links | `rel="noopener noreferrer"` + `<meta name="referrer" content="no-referrer">` |
| Anti-clickjacking | `theme.js` refuses to render inside a foreign frame (Pages can't send `frame-ancestors`) |
| Privacy | Zero third-party requests: no Google Fonts, analytics, trackers or cookies |
| BibTeX | Generated from data with control characters stripped; shown via `textContent` only |

Tested: XSS payloads (`<script>`, `onerror`, `onload`, `javascript:`/`data:` URLs, iframes, CSS injection,
BibTeX field injection) through every field, with 0 executions; WCAG AA contrast (4.5:1) in light and dark;
keyboard navigation and focus management; mobile, tablet and desktop layouts.

**Limits of GitHub Pages:** it can't send custom HTTP headers (HSTS preload, `frame-ancestors`, `X-Content-Type-Options`,
`Permissions-Policy`). If you later add a custom domain, putting Cloudflare in front lets you add those headers.
