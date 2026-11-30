# Test report

## Unit tests
Command: `npm test` (Node.js v22.16.0). Actual result: 13 passed, 0 failed. Coverage includes token normalization, sentence splitting and deduplication, invalid input, item count, frequency ranking, deterministic generation, source context, process concept selection, answer normalization, perfect scores and export.

## Browser demonstration
Actual automated Chromium test of the generated standalone HTML (loaded into a browser page using Playwright, because local HTTP navigation was blocked by the test environment). The following checks passed:

| Check | Result |
|---|---|
| Empty input displays validation message | Pass |
| Example produces five guide items | Pass |
| Flashcard reveals Photosynthesis and navigation resets the answer | Pass |
| Quiz with four correct and one incorrect answer reports 80% | Pass |
| Text download includes the study guide | Pass |
| Clear session resets input and output | Pass |
| 390px viewport has no horizontal overflow | Pass |
| No browser page errors | Pass |

An initial quiz test reported 60% rather than the expected 80% due to generic word selection. The question algorithm was updated to recognize process subjects; a regression test was added, and all unit and browser checks subsequently passed. Screenshots show the actual browser output. The optional HTTP developer-server route and other browser engines were not independently exercised in this environment.
