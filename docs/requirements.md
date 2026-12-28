
# System Requirements

## 1. System Overview

CeriaLearn is a web-based learning platform designed to support children with special needs in PPDK learning environments.

The system consists of four functional modules: Learning Management, Reward Management, Progress Management and Teacher Portal Management.

## 2. Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR01 | Student Profile Selection | Select an available student profile before starting a learning session. |
| FR02 | Activity Selection | Browse and select available learning activities. |
| FR03 | Interactive Learning | Complete Colour Recognition, Number Recognition and Picture Matching activities through guided learning and practice. |
| FR04 | Immediate Feedback | Provide visual feedback, optional audio feedback and supportive hints. |
| FR05 | Reward Management | Calculate and award coins upon successful activity completion. |
| FR06 | Progress Recording and Synchronization | Save completed results locally and synchronize them when connectivity is available. |
| FR07 | Teacher Monitoring and Reports | Allow authenticated teachers to view synchronized learning records and performance reports. |
| FR08 | Teacher Access Control | Protect teacher operations through PIN authentication and session management. |
| FR09 | Student Profile Management | Allow teachers to create, edit, archive and restore student profiles. |

## 3. Quality Attributes

### QA01 — Usability and Accessibility

- Clear navigation and consistent interface design.
- Primary touch targets of at least 48 × 48 CSS pixels.
- Responsive layouts for desktop, tablet and mobile browsers.
- Visual feedback that does not depend solely on colour or audio.
- Adjustable audio preferences.

### QA02 — Modularity and Extensibility

- Separate responsibilities across the four functional modules.
- Common activity abstraction and activity registry.
- New learning activities can be introduced without changing unrelated reward, progress and teacher portal logic.

### QA03 — Performance

- Target visual feedback latency of 100 ms or less.
- Client-side answer evaluation without backend communication.
- Preparation of essential learning assets before session entry.
- Audio playback remains outside the visual feedback critical path.

### QA04 — Offline Resilience

- Loaded learning sessions remain usable during network interruptions.
- Completed activity results are persisted locally before synchronization.
- Pending records are synchronized when connectivity returns.
- Repeated submissions must not create duplicate records or rewards.

### QA05 — Security

- Teacher functions require a valid authenticated session.
- Teacher PINs are stored as salted hashes.
- Protected operations enforce authorization and CSRF protection.
- Login throttling and session expiration restrict unauthorized access.

## 4. Business Rules

- Each learning session belongs to one student and one activity.
- Each activity contains 15 predefined questions.
- Each practice session consists of five selected questions.
- Only first-attempt correct answers contribute to the score.
- Incorrect answers provide supportive hints and allow retries.
- Coins awarded = 10 + (2 × score).
- Each completed attempt has a unique identifier.
- Completed results are saved locally before synchronization.
- Teacher reports contain synchronized records only.
- Archived student profiles retain their learning history.

## 5. System Constraints

- The application uses fictional student profiles.
- Offline support applies to loaded learning sessions.
- Teacher management and reporting require backend connectivity.
- Incomplete learning sessions are not permanently stored.
- The system is an academic prototype and is not intended for production use with real student data.
