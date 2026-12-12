# CeriaLearn

CeriaLearn guides learners through colour, number and picture recognition activities. It saves progress during offline sessions and gives teachers reports on learner performance.

This repository is a clean, collaborative migration of the existing product for a five-member university assignment. Phase 0 provides the project configuration and dependency lockfile. **The application cannot run until the team migrates the modules and provisions the authorised runtime assets.**

## Foundation setup

Install Node.js 24.x and run the following from the repository root.

```sh
npm ci
```

This installs the locked dependencies. Keep credentials, local databases and runtime media out of Git. Media redistribution permission is still pending.

## Proposed module responsibilities

1. **Learner interface** — navigation, learner selection, shared controls, audio and media playback.
2. **Learning activities** — colour, number and picture exercises, question bank and session logic.
3. **Progress and rewards** — offline storage, progress synchronisation and coins.
4. **Teacher portal** — sign-in screens, student roster and progress reports.
5. **Backend and data** — Express APIs, teacher authentication, SQLite storage and shared data contracts.

## Credit

The original product and the eight Foundation configuration files come from [Yhtee678/CeriaLearn](https://github.com/Yhtee678/CeriaLearn), pinned to [`main` at `e80b4efd2cc0bc6ac1c5ad2095ff07921a0494ba`](https://github.com/Yhtee678/CeriaLearn/tree/e80b4efd2cc0bc6ac1c5ad2095ff07921a0494ba).
