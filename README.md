# StudyAssist

StudyAssist is a student productivity application that turns English course notes into a study guide, interactive flashcards, practice quizzes and personalized review suggestions. It was created with ChatGPT assistance for an AI-assisted software development project.

## Features
- Paste course material or load a built-in biology example.
- Extract key sentences and important terms through frequency-based natural language processing (NLP).
- Generate 3–8 study items (fewer if the input has fewer usable sentences).
- Reveal flashcard answers, navigate cards, answer quizzes and get scores and review suggestions.
- Export study material as a text file; clear the session when finished.
- Use the responsive interface offline without an account, API key or paid service.

## Installation and launch
**Easiest:** download or extract the project folder, then double-click `StudyAssist.html` to open it in Chrome, Edge or Firefox. This standalone build contains the same CSS and JavaScript as the modular source. No installation is required.

**Developer mode:** with Python 3 installed, open a terminal in the project folder and run `python -m http.server 8000 --bind 127.0.0.1`, then visit `http://127.0.0.1:8000`. On Windows, use `py` instead of `python` if needed. Press Ctrl+C to stop the server.

## Usage guide
1. Click **Load example notes** or paste your own English notes (at least two meaningful sentences).
2. Choose the maximum number of study items and click **Generate study materials**.
3. Read the guide and review the terms. Open **Flashcards**, reveal answers and move between cards.
4. Open **Quiz**, fill in the blanks and click **Check answers**. Use the score and missed terms to plan your review.
5. Export the guide and flashcards or click **Clear session** to start over.

## Screenshots
### Study guide
![Generated guide](screenshots/01-study-guide.png)
### Flashcards
![Flashcard with revealed answer](screenshots/02-flashcards.png)
### Quiz and feedback
![Quiz result and review advice](screenshots/03-quiz-feedback.png)
### Mobile layout
[View mobile screenshot](screenshots/04-mobile.png)

## Technology and design
HTML5, CSS3, JavaScript ES modules, Node.js built-in testing, Git, ChatGPT. The application uses deterministic NLP (stopword removal, document-frequency ranking, extractive sentence scoring and pattern-based cloze generation). It does not call an LLM or fabricate facts beyond the source material. Notes are held only in the browser session. The optional Python server serves static files locally.

| File | Purpose |
|---|---|
| `index.html` | Modular app markup |
| `src/engine.js` | Analysis, question generation and grading |
| `src/app.js` | Browser events and view rendering |
| `src/styles.css` | Responsive visual design |
| `StudyAssist.html` | Portable application build |
| `tests/engine.test.js` | Automated unit tests |
| `tools/build.mjs` | Rebuild portable HTML from modular files |
| `requirements.md` | Requirements specification |
| `docs/` | Planning, AI usage log, testing and demo |

## Testing and rebuilding
Install Node.js 18 or newer if needed; no npm dependencies are required. Run `npm test`. Run `node tools/build.mjs` after changing the source to regenerate `StudyAssist.html`.

## Limitations and future enhancements
The extraction engine works best with clear English sentences and may select less useful keywords or awkward blanks from complex notes. Quiz grading expects the source term rather than synonyms; source accuracy is not verified. Future enhancements include PDF import, spaced repetition, semantic similarity for answers, optional LLM-generated questions and progress tracking.
