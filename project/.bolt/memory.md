# Project memory

## Product intent & audience

- Single-page marketing site for **Dhisai**, a software & AI engineering studio ("Dhisai" means Direction).
- Audience: businesses seeking web apps, mobile platforms, custom AI/automation, and consulting.
- Full section flow: sticky nav → hero → services ("What We Build") → process → work/portfolio → about → contact form → footer.
- Contact form persists submissions (name, email, company, project type, message) to a database table; browser access is write-only (no reads of others' submissions); success + error states handled.

## Brand personality & voice

- Direction/guidance metaphor is core to brand identity ("Clear direction. Solid software.", "from raw concept to fast, scalable products").
- Confident, precise, production-grade tone; uppercase brand name "DHISAI" with wide letter-spacing.

## Visual design & UX direction

- Dark-mode-first, minimalist geometric tech aesthetic; avoid 3D illustrations, cluttered gradients, drop-shadow bloat.
- Colors: bg #0D111C; surfaces #141A29 with 1px borders #1F293D; accent amber #F7931E (buttons, highlights, directional accents, card hover borders); text white; muted #94A3B8. Primary CTA uses dark navy text on amber.
- Typography: Montserrat (SemiBold/Bold, slightly wide tracking) for headings; Inter for body (Google Fonts).
- Visual motifs: subtle geometric diagonal lines, directional arrows, faint grid background with diagonal amber glow in hero; Lucide icons throughout.
- Logo: custom SVG geometric "D" with upward-right diagonal arrow cut (white + #F7931E).
- CTAs scroll to sections (contact form, portfolio). Mobile: hamburger menu.
- Services grid: 2x2 responsive dark cards with Lucide icons; AI card copy was completed by assistant (user input truncated); 4th card added: Consulting & Audits.
- Portfolio uses real photos (analytics, mobile, AI, dashboard themes) with project narratives.

## Decisions, constraints & rationale

- Framework: Vite + React with Tailwind, hooks, lucide-react; `@/` path alias for imports (see `.bolt/prompt` — not restated here).
- Fourth services card (Consulting & Audits) was invented due to truncated input; user has not yet confirmed wording — flagged as adjustable.
- Build and type check verified passing; fixed a self-import bug in a heading component during verification.

## Open questions & assumptions

- User's original message was cut off mid service #3 — final AI & Automation copy and the Consulting card are assistant-authored and pending user confirmation.
- Portfolio projects are placeholder narratives with stock photos; user may want real case studies.
- Database/lead-storage was assistant-initiated (assumed contact form needs persistence) — confirm this matches expectations.