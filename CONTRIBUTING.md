# Contributing Guidelines

Thank you for wanting to contribute to the **Apex Control Center**! This guide outlines our branching strategies, commit conventions, and submission processes.

## Git Branching Model

Our repository follows a structured branching model to keep coding organized and high-quality:

- **Default Branch**: `main` (represents the production-ready code).
- **Development Branch**: `develop` (integration branch for new features).
- **Feature Branches**: `feature/<feature-name>` (used for writing new features).
  - _Examples_: `feature/dashboard-ui`, `feature/docker-api`, `feature/browser-ssh`, `feature/system-monitor`
- **Bugfix Branches**: `fix/<bug-name>` (used for resolving bugs).
  - _Examples_: `fix/navbar`, `fix/sidebar`

### Flow

1. Check out a branch from `develop`.
2. Commit your modifications following the commit guidelines.
3. Open a Pull Request pointing back to the `develop` branch.
4. After review and CI validation, merge code using Squash & Merge.

---

## Commit Message Convention

We follow a structured commit style inspired by **Conventional Commits**:

`<type>: <description>`

### Types

- `feat`: A new user-facing feature.
- `fix`: A bug fix.
- `docs`: Documentation modifications only.
- `style`: Formatting changes, missing semi-colons, style tweaks (no production code modifications).
- `refactor`: Restructuring code without changing its external behavior.
- `test`: Adding missing tests or correcting existing ones.
- `chore`: Modifying build scripts, tooling, or package configurations.

### Examples

- `feat: add docker container restart capability`
- `fix: prevent navbar text wrapping on narrow screens`
- `docs: update deployment instructions in README`
- `style: run prettier formatter on server routes`
- `refactor: extract container health logic to helper utility`

---

## Code Review Checklist

Before submitting a Pull Request, ensure that:

1. All dependencies are configured properly.
2. The project compiles with `npm run build`.
3. Code formatting is correct via `npm run format`.
4. No broken imports or debug console statements are left in production files.
