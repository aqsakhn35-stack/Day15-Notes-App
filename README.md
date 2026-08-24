
# Day 15 - Notes Application

## Project Description

This project enhances the Notes Application from Day 14 by adding a Light/Dark Theme Switcher using JavaScript and Session Storage.

Users can switch between Light Mode and Dark Mode without refreshing the page. The selected theme is stored in Session Storage and automatically applied when the page is reloaded during the current browser session.

## Features

- Add, edit, delete, and display notes
- Light Mode and Dark Mode
- Theme switching without page refresh
- Theme preference stored using Session Storage
- Theme automatically restored after page reload during the current session
- Clean and responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Session Storage
- Git & GitHub

## Git Workflow

This repository follows standard Git branching and commit conventions used in professional development teams:

**Branch Naming**
- `feature/<name>` — for new features (e.g. `feature/theme-switcher`)
- `bugfix/<name>` — for bug fixes (e.g. `bugfix/theme-persistence`)
- `docs/<name>` — for documentation updates (e.g. `docs/readme-update`)

**Commit Conventions**
This project follows [Conventional Commits](https://www.conventionalcommits.org):
- `feat:` — a new feature (e.g. `feat: add light/dark theme switcher`)
- `fix:` — a bug fix (e.g. `fix: correct theme not persisting on reload`)
- `docs:` — documentation changes (e.g. `docs: update project structure`)

**Merge Process**
- The Theme Switcher feature was developed on the dedicated `feature/theme-switcher` branch.
- Changes were submitted via a pull request, reviewed, and tested before merging.
- After verification, the feature branch was merged into the `main` branch, and any merge conflicts were resolved carefully to keep application functionality intact.

## Screenshots

### Light Mode
![Light Mode](screenshots/light-mode.png)

### Dark Mode
![Dark Mode](screenshots/dark-mode.png)

### Session Storage
![Session Storage](screenshots/session-storage.png)

## Project Structure

```text
Day15-Notes-App/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── light-mode.png
    ├── dark-mode.png
    └── session-storage.png
```
