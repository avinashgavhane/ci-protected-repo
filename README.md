# CI-Protected Repository & Git Workflow

![CI](https://github.com)

## Overview
This repository demonstrates a complete Git workflow featuring:
- Automated Continuous Integration (`.github/workflows/ci.yml`) running on pushes and pull requests.
- Branch protection rules enabled on `main` (pull request requirement, deletion restriction, force-push block).
- Feature branching (`feature` -> `main`), Pull Request review, and merge conflict resolution.

## Project Structure
- `.github/workflows/ci.yml` — GitHub Actions CI pipeline executing `node app.js`.
- `app.js` — Sample Node.js module tested during CI runs.
- `README.md` — Workflow documentation and live CI status badge.
