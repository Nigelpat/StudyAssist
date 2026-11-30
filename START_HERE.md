# Submission instructions

1. Extract the complete ZIP to a folder. Open `StudyAssist.html` and try the example.
2. Review the planning document, requirements and AI usage log. The assignment requires at least ten documented prompts; only one actual student prompt is verified so far. Use the suggested prompts in `docs/AI_USAGE_LOG.md`, enter the actual responses and your own refinements/test results, then save and commit your changes.
3. Create an empty repository named `StudyAssist` at https://github.com/new (do not initialize it with a README). The extracted StudyAssist folder includes the actual local Git history. In Git Bash or a terminal inside that folder, run:

```sh
git log --oneline
git config user.name "YOUR NAME"
git config user.email "YOUR GITHUB EMAIL"
git add docs/AI_USAGE_LOG.md
git commit -m "Document student AI review and validation"
git remote add origin https://github.com/YOUR-USERNAME/StudyAssist.git
git push -u origin main
```

If Git is missing, install it from git-scm.com. Authenticate to GitHub when prompted. Replace the example username and email with your own. The existing commits are AI-assisted implementation commits; they have not been published to GitHub. If your instructor requires personal incremental commits, make and test your own meaningful improvements and commit each separately rather than manufacturing a history.

4. Submit your GitHub repository URL and the project files as requested by the course. Make sure the instructor can access the repository. The full source, planning document, requirements, README, AI log, screenshots and runnable app are already organized in this folder.
