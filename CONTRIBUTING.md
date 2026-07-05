# Contributing

`main` is protected. All changes must go through a pull request.

## Normal Workflow

```bash
git checkout main
git pull --ff-only origin main
git checkout -b codex/<short-task-name>

npm run lint
npm run build

git add -A
git commit -m "<clear change summary>"
git push origin codex/<short-task-name>
```

Then open a pull request into `main`.

## Merge Requirements

- Pull request required.
- CI `build` check must pass.
- 1 approval required.
- Squash merge only.
- Direct pushes, force pushes, and deleting `main` are blocked.

## If You Hit a Protected Branch Error

Do not bypass branch protection. Move the work to a feature branch:

```bash
git checkout -b codex/<short-task-name>
git push origin codex/<short-task-name>
```

Then open a pull request.

