
# System Architecture

## 1. Architecture Overview

CeriaLearn follows a modular client-server architecture with local-first progress persistence.

The frontend handles learning interactions, answer evaluation, feedback and local progress storage. The backend provides centralized data storage, synchronization, teacher authentication and protected student management.

```mermaid
flowchart TD
    UI[React User Interface]
    LM[Learning Management]
    RM[Reward Management]
    PM[Progress Management]
    TP[Teacher Portal Management]
    IDB[(IndexedDB)]
    API[Express REST API]
    DB[(SQLite)]

    UI --> LM
    UI --> TP
    LM --> RM
    LM --> PM
    PM --> IDB
    PM --> API
    TP --> API
    API --> DB
```

## 2. Functional Modules

| Module | Responsibility | Source Location |
|---|---|---|
| Learning Management | Activity content, question selection, session state, answer evaluation and feedback | `client/learning/` |
| Reward Management | Reward calculation and cumulative coin presentation | `client/reward.ts`, `client/progress/coins.ts` |
| Progress Management | Local persistence, synchronization and progress reconciliation | `client/progress/` |
| Teacher Portal Management | Teacher authentication, student management and learning reports | `client/teacher/`, `client/report.ts` |

## 3. Supporting Components

| Component | Responsibility | Source Location |
|---|---|---|
| Application Interface | Navigation, screen composition and shared controls | `client/app/`, `client/components.tsx` |
| Audio Management | Voice guidance, sound effects and background music | `client/audio.ts` |
| Media Management | Learning asset preparation and availability | `client/media.ts` |
| Backend API | Progress submission and protected teacher operations | `server/` |
| Database | Centralized student and learning records | `server/database.ts` |
| Shared Contracts | Common data definitions | `shared/contracts.ts` |
| Question Bank | Predefined learning content | `shared/question-bank.json` |

## 4. Learning Workflow

```mermaid
flowchart TD
    A[Select Student] --> B[Select Activity]
    B --> C[Prepare Learning Assets]
    C --> D[Guided Learning]
    D --> E[Practice]
    E --> F{Answer Correct?}
    F -->|No| G[Supportive Hint]
    G --> E
    F -->|Yes| H{Session Complete?}
    H -->|No| E
    H -->|Yes| I[Calculate Reward]
    I --> J[Save Completed Result]
    J --> K[Display Completion]
    J --> L[Synchronize Progress]
```

Answer evaluation and visual feedback are performed locally. Learning activities do not require a backend response for each answer.

## 5. Data Storage

### SQLite

The backend stores:

- Student profiles and archive status.
- Completed activity results.
- Teacher authentication sessions.
- Login throttling records.

Each completed activity result is associated with a student and identified by a unique attempt ID.

### IndexedDB

The browser stores:

- Completed learning results.
- Synchronization status and retry information.
- Cached student profiles.
- Coin reconciliation information.

Audio preferences are stored separately using browser localStorage.

## 6. Progress Synchronization

```mermaid
sequenceDiagram
    participant L as Learning Management
    participant P as Progress Management
    participant I as IndexedDB
    participant A as Express API
    participant D as SQLite

    L->>P: Completed activity result
    P->>I: Save as PENDING
    I-->>P: Local commit confirmed
    P-->>L: Completion confirmed

    P->>A: Submit activity result
    A->>D: Insert or verify existing attempt

    alt Successful confirmation
        D-->>A: Record confirmed
        A-->>P: Synchronization confirmed
        P->>I: Mark as SYNCED
    else Connection or server failure
        P->>I: Retain pending record
        Note over P,I: Retry eligible records later
    end
```

Unique attempt identifiers and idempotent backend submissions prevent duplicate records during synchronization retries.

## 7. Teacher Access Control

Teacher operations are protected through:

- Six-digit PIN authentication.
- Salted scrypt PIN hashing.
- Server-side session management.
- HttpOnly session cookies.
- Login throttling.
- CSRF and origin validation.
- Session expiration and revocation.

Protected teacher information is cleared when access is locked or connectivity is lost.

## 8. Design Rationale

| Design Decision | Rationale |
|---|---|
| Modular architecture | Separates learning, rewards, progress and teacher responsibilities. |
| Client-side evaluation | Reduces feedback latency and supports offline learning. |
| Local-first persistence | Preserves completed learning results during network interruptions. |
| Idempotent synchronization | Prevents duplicate records during repeated submissions. |
| Activity abstraction | Supports the introduction of additional learning activities. |
| Centralized teacher reporting | Provides consistent reports based on synchronized records. |

## 9. Verification

The application uses Vitest for unit and API testing and Playwright for end-to-end testing.

End-to-end coverage includes learning workflows, audio playback, responsive layouts, visual feedback performance, teacher authorization, offline synchronization and reward consistency.

The final local sequential end-to-end test run passed all 30 tests. Sequential execution is used because the tests share a test server and database, and several tests measure rendering and media performance.

## 10. Limitations

CeriaLearn is an academic prototype using fictional student data. It does not provide individual student authentication, full offline cold-start support or independent verification of client-submitted scores.
