# Portfolio
`npm install && npm run dev`

Deploy: push to GitHub, import in Vercel, add the variables from .env.example, redeploy.
- Resend: create an API key; CONTACT_FROM_EMAIL must be on a domain you verified in Resend.
- Gemini: set GEMINI_API_KEY; without it the assistant answers from keywords.
- Umami: set the script URL and website ID.
- Resume: add public/resume.pdf and redeploy.
- Articles: add .md files to content/journal (title, date, category).
- Set NEXT_PUBLIC_SITE_URL to your final domain.
Rate limiting is per server instance; use a shared store for stricter limits.
