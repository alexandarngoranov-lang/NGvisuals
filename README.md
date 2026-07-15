# NG Visuals final website

## Open locally
Double-click `index.html`.

## GitHub Pages
Upload all files to the repository root. The visual site, FR/EN switch, animations, reviews, FAQ and assistant fallback work on GitHub Pages.

## Live automatic email + full AI
GitHub Pages cannot run server functions. Deploy the same folder on Vercel and set:
- `SMTP_USER`
- `SMTP_PASS` — Gmail App Password
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

The live form then sends:
1. The project request to `alexandar.ngoranov@gmail.com`
2. A confirmation email to the visitor

The full AI advisor uses the visible page content plus conversation history. Without Vercel configuration, the built-in advisor still answers common questions locally.
