# CeriaLearn

A Digital Learning Platform for Children with Special Needs

CeriaLearn is an interactive web-based learning platform designed to support children with special needs in PPDK learning environments. It provides guided learning activities, immediate feedback, a reward system and progress monitoring for teachers.

## Features

### Learning Management
- Colour Recognition, Number Recognition and Picture Matching
- 45 predefined questions across three learning activities
- Guided learning cards and interactive practice
- Immediate visual feedback, voice guidance and supportive hints

### Reward Management
- Coin rewards upon activity completion
- First-attempt scoring
- Personal cumulative coin totals

### Progress Management
- Local progress storage using IndexedDB
- Offline learning during loaded sessions
- Automatic progress synchronization
- Duplicate transaction prevention

### Teacher Portal Management
- PIN-based authentication
- Student profile management
- Student archiving and restoration
- Individual learning history and performance reports

### Accessibility and Personalisation
- Responsive layouts for desktop, tablet and mobile browsers
- Touch-friendly controls
- Adjustable background music, voice and sound effects
- Visual feedback independent of audio playback

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express |
| Database | SQLite |
| Local Storage | IndexedDB |
| Testing | Vitest, Playwright |
| Continuous Integration | GitHub Actions |

## Project Structure

```text
CeriaLearn-Assignment2/
├── .github/workflows/   # Continuous integration
├── client/              # Frontend application
├── server/              # Backend API and database
├── shared/              # Shared contracts and question bank
├── public/assets/       # Runtime media assets
├── scripts/             # Setup and development scripts
├── tests/               # End-to-end tests
├── docs/                # System documentation
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24.x
- npm
- Microsoft Edge

### Installation

Install project dependencies:

```bash
npm ci
```

All required runtime assets are included in the repository.

Configure the teacher PIN on Windows:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\configure-teacher.ps1
```

Enter a six-digit PIN when prompted.

Verify the application setup:

```bash
npm run setup
```

### Running the Application

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

The development server starts both the frontend and backend services.

## Testing

```bash
npm run typecheck
npm run lint
npm run build
npm test
npm run test:e2e
```

The test suite covers learning activities, progress synchronization, reward consistency, teacher authorization, audio playback, responsive layouts and visual feedback performance.

End-to-end tests run sequentially to maintain consistent performance measurements and avoid interference between tests using the shared test database.

## Quality Attributes

| Quality Attribute | Implementation |
|---|---|
| Usability and Accessibility | Clear navigation, touch-friendly controls and multimodal feedback |
| Modularity and Extensibility | Activity abstraction, modular components and shared contracts |
| Performance | Client-side answer evaluation and prepared learning assets |
| Offline Resilience | Local persistence, automatic synchronization and idempotent submissions |
| Security | PIN authentication, session management and protected teacher operations |

## Extensibility Experiment

The [official deployment](https://cerialearn-assignment2.onrender.com/) offers three activities (Colour Recognition, Number Recognition and Picture Matching).

The separate [four-activity prototype](https://github.com/Yhtee678/CeriaLearn-Assignment2/tree/experiment/shape) adds Shape Recognition to test whether a new activity can use the existing learning workflow without changing the backend. It extends `Activity` and uses the activity registry, answer evaluation, feedback, rewards, progress synchronization and teacher reports.

See the [experiment guide](https://github.com/Yhtee678/CeriaLearn-Assignment2/blob/experiment/shape/docs/SHAPE-EXPERIMENT.md) for setup instructions and test results.

## Project Scope

CeriaLearn is an academic prototype using fictional student profiles. Offline support applies to loaded learning sessions. Teacher management and reporting require backend connectivity.

## Academic Project

CKS221 — Software Architecture and Design

School of Computer Sciences  
Universiti Sains Malaysia

Group 28

## Asset Credits — Voice Audio by elevenlabs.io

Voice audio generated using [ElevenLabs](https://elevenlabs.io/).

See [Asset Credits and Licensing](docs/ASSET-LICENSING.md)
for asset sources and licensing information.
