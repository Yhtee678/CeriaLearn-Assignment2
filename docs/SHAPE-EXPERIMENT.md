# Shape Recognition experiment

Can a fourth activity use the existing learning workflow without changing the server? This branch ports the reviewed difference between e80b4ef and aa45a46 from the earlier experiment onto Assignment 2 main at 1737cf8. The official submission keeps three activities.

## How it works

- `client/learning/content.ts` registers a ShapeRecognition subclass of Activity with five fixed cards and five questions. Each prompt has three image options and a stable correct option ID.
- `public/assets/covers/shape.svg` and the five SVGs in `public/assets/shapes/` supply the cover and illustrations. All are tracked. Shape has no recorded narration, so `LearningScreen.tsx` hides unavailable replay controls and `session.ts` skips empty audio preload paths. Shared feedback audio remains available.
- `client/styles/production.css` uses four columns above 980 px and two at 801–980 px when a fourth activity exists.
- `client/learning/session.test.ts` checks registration while keeping the original 45-question bank assertions. `tests/e2e/shape.spec.ts` checks the menu, cards, practice, rewards, sync and a separate teacher browser session. It uses Student 2 because the save recovery test needs Student 5 to start with zero coins. `tests/e2e/workflows.spec.ts` uses `legacy` as the unknown activity ID because `shape` is now registered.

The existing evaluator, hints and feedback, points calculation, local progress queue, sync API, shared contracts, database schema and teacher reports handle Shape unchanged. No dependency or deployment changes are needed.

## Windows PowerShell

Use Git, Node.js 24.x and Microsoft Edge. After the branch is published, clone it into a new directory.

```powershell
git clone --branch experiment/shape --single-branch https://github.com/Yhtee678/CeriaLearn-Assignment2.git CeriaLearn-Assignment2-Shape
Set-Location .\CeriaLearn-Assignment2-Shape
npm.cmd ci
```

For the existing local worktree, start at the next block. In a fresh PowerShell session in the experiment directory, run this once and choose your own six-digit teacher PIN. The helper refuses to overwrite an existing .env.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\configure-teacher.ps1 -Origin http://127.0.0.1:3217
if ($LASTEXITCODE -ne 0) { throw 'Teacher configuration failed' }
(Get-Content .env) -replace '^PORT=.*','PORT=3217' -replace '^CERIA_DB_PATH=.*','CERIA_DB_PATH=data/shape.sqlite' | Set-Content .env -Encoding ascii
```

Launch from the experiment directory with no inherited CERIA_* overrides.

```powershell
$env:HOST='127.0.0.1'
npm.cmd run setup
npm.cmd run build
npm.cmd run server
```

Open http://127.0.0.1:3217/ in a fresh browser profile. Keep this origin for both learning and teacher access so storage stays separate from the official app. Use Ctrl+C to stop. The ignored data/shape.sqlite persists across runs.

Choose Start Learning, Student 2 and Shape Recognition. Advance through Circle, Square, Triangle, Rectangle and Oval. Match each prompt on the first try. Check for 20 coins and Synced, then unlock Teacher Portal and select Student 2 in Reports to verify 5/5 and 20 coins. In a separate attempt, choose a wrong shape and check the retry cue and hint before correcting it.

## Regression checks

After building, leave port 3100 free. Playwright starts its own server at http://127.0.0.1:3100 with in-memory SQLite and the repository's test-only teacher fixture. It does not use the manual database.

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run test:e2e
```

## Local results

Windows, Node 24.14.0, Microsoft Edge. Type checking, lint and production build passed. Vitest passed 6/6 across four files. The initial Playwright run passed 31/33 due to the two fixture conflicts above. After those changes the full suite passed 33/33 in 3.8 minutes, including all three original activities, online/offline Shape retry hints and correct feedback, five first-try Shape answers, 20 coins, Synced and the separate teacher report showing 5/5 and 20.

The 107 baseline media files passed manifest validation. The production server on port 3217 with a separate smoke-test SQLite file returned HTTP 200 for the app and all six Shape SVGs. Browser workflows ran on 3100 only. Other browser engines, the interactive PIN setup and a remote clone were not tested.
