# Final test report

## Unit tests
Command: `npm test` (Node.js v22.16.0). Actual final result: **21 passed, 0 failed**. The original 13 tests still pass. Eight added tests cover case-insensitive deduplication, exact input length boundary, deterministic rank ties, one-blank generation, skipping repeated-only sentences, hyphen normalization, decimal/negative number preservation and missing/empty answer sets.

## Browser checks
The revised standalone HTML was loaded in Chromium using Playwright. The following assertions passed:

| Check | Result |
|---|---|
| Blank input displays validation error | Pass |
| Example generates five guide items and announces status | Pass |
| Reveal shows Photosynthesis and sets aria-expanded=true | Pass |
| Next card hides answer and resets aria-expanded | Pass |
| Four correct answers out of five produce 80% | Pass |
| Export downloads text containing the study guide | Pass |
| Clear session resets input and output | Pass |
| Injected HTML is rendered as text, not markup | Pass |
| No-question input disables card and quiz controls | Pass |
| 390px mobile viewport has no horizontal overflow | Pass |
| No HTTP(S) requests observed during checks | Pass |
| No browser page errors observed | Pass |

Updated screenshots were captured from this browser run. This is not a comprehensive security or accessibility audit; screen-reader software, other browsers and the optional developer HTTP-server route were not independently tested. The browser test loads standalone HTML contents directly, not through a local file URL. The student reported testing the original standalone app on their own device; they should also open this revised build before submission.

For optional reproduction, install Python Playwright and its Chromium browser (`python -m pip install playwright`, `python -m playwright install chromium`), then run `python tools/browser_test.py`. Set `CHROMIUM_PATH` if using an installed Chromium executable. The script regenerates screenshots.
