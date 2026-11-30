# StudyAssist — Project planning document

**Course project:** AI-Assisted Software Development

## Problem statement
Students often spend more time organizing lecture notes than reviewing them. Manually identifying key concepts, writing flashcards and creating practice questions can be repetitive. StudyAssist reduces that overhead by turning existing notes into structured review material.

## Objectives
- Build an accessible, local application that transforms notes into study material.
- Provide immediate quiz feedback and recommendations based on missed concepts.
- Demonstrate AI-assisted requirements analysis, design, implementation, testing and documentation transparently.

## Functional requirements and system features
See `requirements.md` for the acceptance criteria. Main features: notes input and sample, ranked study guide, keyword extraction, interactive flashcards, cloze quizzes, scoring, recommendations and text export.

## Software design
The browser handles input, validation, NLP processing, rendering and session state. `src/engine.js` splits notes into sentences, ranks key terms and sentences, extracts definitions where possible and builds cloze questions. `src/app.js` manages DOM events and view state. `index.html` and `src/styles.css` provide the interface. Tests exercise the pure engine independently of the UI.

Data flow: Notes → validation → sentence and token extraction → weighted ranking → guide/cards/quiz → user answers → score and recommendations. No notes are transmitted or persisted.

## Technology stack
HTML5, CSS3, JavaScript (ES modules), Node.js built-in test runner, Git/GitHub, Python standard-library static server, ChatGPT for assisted development. The shipped application uses deterministic extractive NLP rather than a hosted LLM.

## Proposed development timeline
| Milestone | Planned work | Evidence |
|---|---|---|
| 1 | Define problem and requirements | Planning and requirements documents |
| 2 | Design and implement extraction engine | Engine source and tests |
| 3 | Develop quiz and feedback | Quiz source and tests |
| 4 | Build responsive interface | HTML, CSS and UI source |
| 5 | Validate and document | Test results and screenshots |
| 6 | Student review and publication | Student AI log and GitHub link |

This is a milestone sequence, not a claim of work completed across multiple dates.
