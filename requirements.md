# Requirements specification — StudyAssist

## Scope and assumptions
A single-user browser application transforms pasted English course notes into an extractive study guide, flashcards, fill-in-the-blank quizzes and review suggestions. It runs locally without accounts, API keys or paid services. Notes should contain at least two meaningful sentences; headings and bullet points are supported. The application uses lightweight NLP heuristics, not a trained generative model, and does not fact-check source notes. PDF parsing, cloud sync and collaborative study are out of scope.

## Functional requirements
| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Accept course notes and example input | User can paste notes or load sample, choose 3–8 items |
| FR-02 | Validate input | Reject empty, too short, oversized or unusable notes with clear messages |
| FR-03 | Generate study guide | Display ranked source sentences and keywords |
| FR-04 | Create flashcards | Show term or question; reveal answer and navigate cards |
| FR-05 | Generate quiz | Display cloze questions; accept answers, grade and provide feedback |
| FR-06 | Recommend review | Show score and topics missed or next step |
| FR-07 | Reset and regenerate | Clear current session or generate new material without stale results |
| FR-08 | Export study materials | Download a text copy of guide and flashcards |

## Non-functional requirements
- NFR-01: No network requests or third-party services; notes stay in the browser session.
- NFR-02: Support current desktop and mobile browsers; responsive layouts, labeled controls and keyboard accessibility.
- NFR-03: Limit notes to 20,000 characters to bound processing; no external runtime dependencies.
- NFR-04: Separate analysis logic from UI; use meaningful names and unit tests.
- NFR-05: Display errors without crashing; render input as text, never executable markup.
- NFR-06: Generate deterministic output for identical input and settings.
