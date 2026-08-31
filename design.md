# Design â€” Gym Management System

A locked design system for this app's dashboard. Every page redesign reads this
file before emitting code. Do not regenerate per page â€” extend or amend this
file when the system needs to grow.

## Genre
modern-minimal

## Macrostructure family
- App pages (dashboard): Workbench â€” dense sidebar + content column, card panels
  as section containers, no hero.
- Marketing pages: unchanged (out of scope).

## Theme
- --color-paper:   oklch(0.145 0.005 260)   (zinc-950)
- --color-paper-2: oklch(0.185 0.005 260)  (zinc-900)
- --color-ink:     oklch(0.92 0.003 260)   (zinc-100)
- --color-ink-2:   oklch(0.65 0.005 260)   (zinc-400)
- --color-rule:    oklch(0.24 0.005 260)   (zinc-800)
- --color-accent:  oklch(0.72 0.14 195)     (teal #2dd4bf)
- --color-focus:   oklch(0.72 0.14 195)

## Typography
- Display: Raleway, weight 600 (semibold), style normal
- Body:    Raleway, weight 400
- Mono:    ui-monospace, SFMono-Regular, monospace
- Display tracking: -0.01em
- No italic headings.

## Spacing
Tailwind default 4-pt scale. Semantic Tailwind classes only.

## Motion
- Durations: 150ms (micro), 200ms (panel)
- Easing: cubic-bezier(0.2, 0, 0, 1) --ease-out
- prefers-reduced-motion: collapse to opacity only.

## Component voice
- Cards: rounded-lg border border-zinc-800 bg-zinc-900 p-6, no shadow.
- Buttons primary: bg-gold-400 text-zinc-950 font-semibold hover:bg-gold-300 rounded
- Buttons secondary: border border-zinc-700 text-zinc-200 hover:bg-zinc-800 rounded
- Inputs: bg-zinc-950 border border-zinc-700 rounded focus:border-gold-400 focus:outline-none
- Status pills: text-xs font-semibold uppercase tracking-wide rounded px-2.5 py-0.5
- Tables: text-sm text-left, header text-zinc-400 border-b border-zinc-800, rows divide-y.
- Headings: sentence case, no uppercase, no italic.
- Labels/eyebrows: NO numbered section tags. text-xs text-zinc-400 font-medium.

## Anti-patterns (banned in dashboard)
- Shadows on cards (shadow-md/xl/gold glow).
- border-2 border-gold highlights â€” use 1px accent left-border only.
- Uppercase display headings.
- Invented metrics.
- Mojibake characters.
- Gradient backgrounds except the single subtle gold radial in index.css.