# Agent Guidelines for ACE² Lab Website (`ace2lab.github.io`)

Concise tool-neutral entry point for AI agents editing the official public GitHub Pages site for ACE² Lab (`https://ace2.knu.ac.kr`), built on the `al-folio` v1 thin-starter (`theme: al_folio_core`).

---

## 1. Authoritative Rule & Skill SSOT

- **Workspace Deployment & Attribution SSOT**: Read `GEMINI.md` in this repository root first.
- **Full Design, Data & i18n Contracts**: Read `../../skills/ace2lab-website-architect/SKILL.md` and its `references/design_tokens.md` before editing `_pages/`, `_data/`, `_bibliography/`, `_includes/`, or `assets/css/`.
- **Global Persona & Rigor**: Inherits `../../global_rules/GLOBAL_RULES.md` (`경북대학교 과학기술대학 에너지화학공학과`, `ACE² Lab`, zero inline bolding).

---

## 2. Thin-Starter Boundaries & Verification Gates

- **Forbidden Gem-Owned Paths**: NEVER create `_layouts/`, `_sass/`, `_scripts/`, `assets/tailwind/`, `tailwind.config.js`, or `assets/webfonts/`. Local overrides belong strictly in `_includes/`, `_plugins/`, `_data/`, `_pages/`, and `assets/css/`.
- **Local Production Build (Ruby 3.3)**:
  ```bash
  JEKYLL_ENV=production PATH="/opt/homebrew/opt/ruby@3.3/bin:$HOME/.local/bin:$PATH" bundle exec jekyll build
  ```
- **Mandatory 4-Gate Pre-Push Lint**: Every push to `origin main` MUST pass all four gates cleanly in the same turn:
  ```bash
  npm run lint:style-contract && npm run lint:asset-refs && npm run lint:i18n && npm run lint:prettier
  ```
- **Unattended Sidecar Restriction**: Scheduled/unattended sidecars (e.g. `weekly-vault-governance-audit`) MUST NEVER run `git commit` or `git push` here; stage read-only patches under `../../tasks/web_staging/` instead.
- **Dual-Agent Commit Trailers**: Append `Co-Authored-By: Antigravity <antigravity@noreply.local>` or `Co-Authored-By: Claude <noreply@anthropic.com>` per `GEMINI.md` §2.
