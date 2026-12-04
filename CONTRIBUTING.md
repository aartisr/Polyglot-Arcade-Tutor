# Contributing to PolyGlot Arcade Tutor

Thanks for helping make programming feel more welcoming. Contributions of every size are useful: a clearer sentence, a better hint, an accessibility fix, a new lesson check, or a whole new game path.

## Before you start

1. Search existing issues and discussions.
2. For a larger change, open a discussion first so the learning goal is clear.
3. Keep the beginner experience in view: explain the why, reduce surprises, and prefer visible feedback.

## Local workflow

```bash
bun install
bun run dev
```

Run the full validation suite before opening a pull request:

```bash
bun run lint
bun run test:games
bun run build
```

If you add or remove a game, run `npm run sync:games` explicitly when you want to inspect the generated catalog. Do not hand-edit generated game-index files.

## Where changes belong

- Lesson content: `src/data/` or a game definition in `src/games/`
- New game behavior: `src/engines/`
- Shared UI: `src/components/`
- Routes and page composition: `src/app/`
- Workspace persistence and progress: `src/store/`
- Scaffolding and validation: `scripts/`
- Public documentation: `README.md`, `docs/`, or `wiki-pages/`

## Design principles

- Make the next action obvious.
- Treat errors and failed tests as helpful feedback.
- Keep touch targets comfortable and keyboard paths complete.
- Respect reduced-motion preferences and readable contrast.
- Do not require an account for the core lessons.
- Keep learner data private and avoid adding unnecessary telemetry.
- Make examples runnable, inspectable, and easy to remix.

## Pull requests

Describe the learner or contributor problem, the change, and how you verified it. Include screenshots or a short recording for visual changes, and note any Firebase or deployment configuration needed to reproduce the result.

Small, focused pull requests are easier to review and easier for future learners to study.
