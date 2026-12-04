# PolyGlot Arcade Tutor

Learn programming by making small games you can play, inspect, remix, and share.

[![Try the live tutor](https://img.shields.io/badge/Try%20the%20live%20tutor-00d9ff?style=for-the-badge&logo=googlechrome&logoColor=07111f)](https://pat.pcssiirobotics.org/)
[![Build](https://img.shields.io/badge/build-Vite%20%2B%20React-646cff?style=flat-square&logo=vite&logoColor=white)](https://github.com/aartisr/Polyglot-Arcade-Tutor)
[![TypeScript](https://img.shields.io/badge/TypeScript-first-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

PolyGlot Arcade Tutor is an open-source, browser-based coding studio for curious beginners, supportive mentors, classrooms, clubs, and game-jam teams. It turns programming concepts into short, visible experiments: read a challenge, edit a few lines, run the game, inspect the result, and try again.

No setup is required to try the lessons. The live app works in a modern browser, and the core learning experience remains useful even when shared Firebase features are not configured.

## Start here

| I want to… | Go to… |
| --- | --- |
| Try a finished game | [Open the live tutor](https://pat.pcssiirobotics.org/) → **Play game** |
| Learn by changing code | [Open the live tutor](https://pat.pcssiirobotics.org/) → **Start learning** |
| Browse lessons without launching the app | [Lesson guide](https://pat.pcssiirobotics.org/discover/) |
| Run the project locally | [Local setup](#run-it-locally) |
| Add a new game or lesson | [Contributor guide](CONTRIBUTING.md) |
| Ask a question or propose an idea | [GitHub Discussions](https://github.com/aartisr/Polyglot-Arcade-Tutor/discussions) |

## A gentle first five minutes

1. Pick a game and choose **Start learning**.
2. Read the goal and find the `TODO` in the editor.
3. Change one small thing, then choose **Run Canvas** or press `Ctrl/Cmd + Enter`.
4. Choose **Run Tests**. A failed check is feedback, not a dead end.
5. Use **Stuck on a TODO?** for hints, then move to the next step when you are ready.

At the end of a path, you can play the completed reference game, download a standalone playable HTML file, or download your current source code. Your progress and editor state are stored locally for a low-friction, privacy-friendly start.

## What you can learn

- **Neon Dungeon** — draw a hero, add movement, handle collisions, and build a complete rogue crawler.
- **Cyber Invaders** — create a space shooter with movement, lasers, enemies, and defenses.
- **Arena Survivor** and **Cozy Garden** — explore additional lesson paths and the game-definition format.
- **JavaScript, Python, and Java views** — compare the same idea across languages. JavaScript runs in the browser; Python and Java are guided learning views with simulated previews and code-aware lesson checks.
- **Real tools for real learning** — hints, tests, console output, downloadable code, touch controls, keyboard shortcuts, achievements, and optional community features.

## Why this project exists

The project is designed around a simple promise: a first-time maker should be able to find a starting point without feeling lost, while an experienced maker should have room to remix the lesson and help someone else.

That makes this a good fit for:

- **Game jams:** use the first step as a group warm-up, then let teams remix the story, art, rules, and controls.
- **Mentors:** ask learners to predict what a change will do before they run it.
- **Classrooms and clubs:** use one short path per session and compare how different languages express the same idea.
- **Self-directed learners:** work at your own pace, keep the app installed as a PWA, and export what you make.

## Run it locally

You need [Node.js 22.12+](https://nodejs.org/en/download), [Bun](https://bun.sh/), and a modern browser.

```bash
git clone https://github.com/aartisr/Polyglot-Arcade-Tutor.git
cd PolyGlot-Arcade-Tutor
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). The project also works with the equivalent `npm` commands.

Before opening a pull request:

```bash
bun run lint
bun run test:games
bun run build
```

The build generates the app plus crawlable lesson pages, `sitemap.xml`, `robots.txt`, and `llms.txt`. Set `PUBLIC_SITE_URL` when building a deployment on a domain other than the official site.

### Search and AI discovery after deployment

The production build publishes a canonical homepage, a crawlable lesson hub, one stable URL per lesson, Open Graph and Twitter cards, JSON-LD for the web app/course/lessons, `robots.txt`, `sitemap.xml`, `llms.txt`, and `ai.txt`. After publishing your own deployment:

1. Set `PUBLIC_SITE_URL` to the public HTTPS origin and rebuild.
2. Verify the site in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/).
3. Submit `https://your-domain.example/sitemap.xml` in both consoles.
4. Inspect the homepage and a lesson URL with each console's URL inspection tool.
5. Share the canonical lesson URLs in relevant teaching communities and link the repository from your own profiles.

Search engines and answer systems decide inclusion and ranking independently. Accurate, useful lesson content and genuine links from educators are more valuable than keyword repetition.

### Optional shared features

The checked-in `firebase-applet-config.json` lets the interface start without an `.env` file. For a public fork, create and use a Firebase project you control, update that client configuration, and review `firestore.rules` before enabling profiles, leaderboards, co-op, or other shared features. Never commit private keys or sensitive learner data.

For a Vercel deployment, import the repository with the project root as the root directory. `vercel.json` selects the Vite build and publishes `dist`. The core lessons need no server process or build-time secret.

## Project map

```text
src/
├── app/              Routes and screens
├── components/       Reusable lesson, editor, preview, and community UI
├── data/             Lesson content and generated game catalog
├── engines/          Self-contained playable game engines
├── games/            One-file game definitions and lesson paths
├── services/         Registry, runners, exports, and collaboration services
├── store/            Local workspace and progress state
└── types/            Shared curriculum and game contracts
scripts/
├── new-game.mjs      Scaffold a complete starter game
├── sync-games.mjs    Generate the game catalog
└── verify-games.ts   Validate game definitions and exports
```

The architecture keeps curriculum, game definitions, engines, and interface components separate. That makes it possible to improve the learning experience without rewriting every game—and makes new games approachable for contributors.

## Add a game

Scaffold a complete starter in one command:

```bash
npm run game:new -- comet-dash "Comet Dash"
```

This creates a game definition with a working canvas game, a lesson, three language examples, touch controls, and a generated guide entry. Customize the file in `src/games/`, then run:

```bash
npm run test:games
npm run lint
npm run build
```

The catalog is synchronized automatically by development, lint, test, and build commands. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contributor workflow and design principles.

## Community standards

This is a learning project. Please be kind, specific, and generous with context. Good contributions include clearer hints, accessibility improvements, new lesson checks, new language examples, better documentation, and new game engines.

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before making a change.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Review [SECURITY.md](SECURITY.md) before reporting a vulnerability.
- Use [GitHub Discussions](https://github.com/aartisr/Polyglot-Arcade-Tutor/discussions) for questions and teaching ideas.

## Acknowledgements and citation

Made for Hack Club Haven, hosted by [PCSS II Robotics Club](https://pcssiirobotics.org/).

If this project helps a class, club, workshop, or research project, please cite it using [CITATION.cff](CITATION.cff) or the GitHub **Cite this repository** action:

> Ravikumar, A. S. (2026). *PolyGlot Arcade Tutor* [Computer software]. https://github.com/aartisr/Polyglot-Arcade-Tutor

Built with React, TypeScript, Vite, Monaco Editor, Firebase, TanStack Router, and a lot of curiosity.

<small>By <a href="https://ai-aarti.com/" rel="author">Aarti S Ravikumar</a></small>
