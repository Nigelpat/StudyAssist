# Requirements specification — StudyAssist

## Scope and assumptions
A single-user browser application transforms pasted English course notes into an extractive study guide, flashcards, fill-in-the-blank quizzes and review suggestions. It runs locally without accounts, API keys or paid services. Notes should contain at least two meaningful sentences; headings and bullet points are supported. The application uses lightweight NLP heuristics, not a trained generative model, and does not fact-check source notes. PDF parsing, cloud sync and collaborative study are out of scope.

## Functional requirements
| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Accept course notes and example input | User can paste notes or load sample, choose a maximum of 3, 5 or 8 items |
| FR-02 | Validate input | Reject blank input, input over 20,000 characters, or fewer than two distinct meaningful sentences (case-insensitive); show clear messages |
| FR-03 | Generate study guide | Display up to the selected number of ranked source sentences and up to eight keywords |
| FR-04 | Create flashcards | Show single-blank questions; reveal/hide answers and navigate cards; disable navigation when unavailable |
| FR-05 | Generate quiz | Display one blank per question; grade without case, word-hyphen or incidental punctuation differences; retain decimal points and numeric signs |
| FR-06 | Recommend review | Show correct count, total, rounded percentage and missed concepts or next step |
| FR-07 | Reset and regenerate | Clear current session or generate new material without stale results |
| FR-08 | Export study materials | Download a .txt copy of guide, keywords and flashcards |

## Non-functional requirements
- NFR-01: No network requests or third-party services; notes stay in the browser session.
- NFR-02: Support current desktop and mobile browsers; responsive layouts, labeled controls, visible keyboard focus, live generation status and flashcard expanded state.
- NFR-03: Limit notes to 20,000 characters to bound processing; no external runtime dependencies.
- NFR-04: Separate analysis logic from UI; use meaningful names and unit tests.
- NFR-05: Display errors without crashing; render input as text, never executable markup.
- NFR-06: Generate deterministic output for identical input and settings.
