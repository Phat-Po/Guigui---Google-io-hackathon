# Agent Instructions

This repository protects `main`. Do not try to push directly to `main`.

If a user asks you to push, publish, or save changes to GitHub, follow this flow:

1. Check the current branch:

   ```bash
   git branch --show-current
   ```

2. If the current branch is `main`, stop and create a feature branch first:

   ```bash
   git checkout -b codex/<short-task-name>
   ```

3. Make the smallest useful change.
4. Run the relevant checks:

   ```bash
   npm run lint
   npm run build
   ```

5. Commit and push the feature branch:

   ```bash
   git add -A
   git commit -m "<clear change summary>"
   git push origin codex/<short-task-name>
   ```

6. Open a pull request into `main`.

Direct pushes to `main` are intentionally blocked by GitHub branch protection. If a direct push fails with a protected-branch error, do not work around it. Tell the user:

> `main` is protected. I cannot push directly to it. I will push this work to a feature branch and open a pull request so CI and review can run.

Only change branch protection if the repository owner explicitly asks for an emergency admin override.

