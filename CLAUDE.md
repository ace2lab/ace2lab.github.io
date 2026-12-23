# CLAUDE.md (`projects/ace2lab.github.io`)

Claude Code operational instructions for the ACE² Lab public website (`https://ace2.knu.ac.kr`).

@GEMINI.md
@AGENTS.md

---

## Claude-Specific Guardrails

- **Rule SSOT**: `GEMINI.md` (workspace deployment & attribution) and `AGENTS.md` (thin-starter boundaries & 4-gate lint) above are authoritative; full editorial/data/i18n specs live in `../../skills/ace2lab-website-architect/SKILL.md`.
- **Push Approval**: Per `~/.claude/CLAUDE.md` (`configs/claude/CLAUDE_GLOBAL.md` §3), do NOT execute `git push` autonomously unless Prof. Yim explicitly requests live deployment in the active session and all four npm lint gates pass.
- **Formatting**: Run `npx prettier --write <changed files>` before `npm run lint:prettier` (`printWidth: 150`).
