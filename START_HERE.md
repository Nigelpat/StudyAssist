# Submission instructions — final revision

1. Extract this final ZIP to a new folder (do not mix it with the earlier version). Open `StudyAssist.html` and test the example, flashcards, quiz and export.
2. Read `docs/AI_USAGE_LOG.md`, `docs/PROJECT_PLAN.md`, `requirements.md` and `README.md`. The log records the actual prompts, student approvals and AI implementation. Verify it accurately reflects your participation. Do not claim AI-authored changes as independent work.
3. Create an empty repository named `StudyAssist` at https://github.com/new (do not initialize with README, license or gitignore). Choose visibility according to your instructor's requirements.
4. Open the extracted StudyAssist folder in VS Code, select Terminal → New Terminal, then run:

```sh
git log --oneline
git status
git config user.name "YOUR NAME"
git config user.email "YOUR GITHUB EMAIL"
git remote add origin https://github.com/YOUR-USERNAME/StudyAssist.git
git push -u origin main
```

Replace the name, email and username placeholders. If `origin` already exists, use `git remote set-url origin https://github.com/YOUR-USERNAME/StudyAssist.git` instead. If Git is missing, install Git from https://git-scm.com. Authenticate when prompted. No new commit is required to push the already committed package; commit your own changes if you make any. The local `.git` directory contains real AI-assisted commits, not a claim of independent student development. If your instructor requires personally authored commits, make and test your own meaningful changes.

5. Verify GitHub displays the files and commit history. Copy the repository URL. Submit the URL, ZIP/source, README, requirements, completed AI usage log, project plan and screenshots/demo as requested by your course. Make sure the instructor has access. The repository has not been published by ChatGPT.
