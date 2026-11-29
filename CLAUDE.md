# tone-check

Detects the gap between intended tone and how a message likely reads. Client-side only, no API calls.

## Stack
- Vanilla HTML/CSS/JS, no framework, no build step
- Static site deployed to GitHub Pages
- All analysis runs in-browser via pattern matching

## Architecture
- `patterns.js` — pattern definitions (regex, intent, reads-as, severity)
- `analyzer.js` — analysis engine, structural checks, overall scoring
- `app.js` — UI, examples, rendering
- `style.css` — responsive, dark-mode-first, warm color palette
- `index.html` — single page

## Rules
- No build step. No dependencies. Opens from file system.
- No LLM API calls. All detection is heuristic/pattern-based.
- Never rewrite the user's text — only detect and label.
