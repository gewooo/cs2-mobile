# Contributing to Citisense

Welcome to the Citisense Monorepo! This project contains multiple applications in a single repository.

## Project Structure

```
citisense/
  ├── apps/
  │   ├── citizen_mobile/  # Android App for Citizens
  │   ├── citizen_web/     # Web App for Citizens
  │   └── admin_desktop/   # Windows App for Admins
  └── packages/
      ├── citisense_core/  # Shared Logic (API, Models, State)
      └── citisense_ui/    # Shared Design System
```

## Simultaneous Work Strategy (The "Night Shift" Rules)

Since multiple developers may be working simultaneously, please adhere to these **Safe Zones** to avoid conflicts:

- **Zone A (Safe): Mobile Developer**
  - work primarily in `apps/citizen_mobile/`
  - You own this directory.

- **Zone B (Safe): Web Developer**
  - work primarily in `apps/citizen_web/`
  - You own this directory.

- **Zone C (Safe): Admin Developer**
  - work primarily in `apps/admin_desktop/`
  - You own this directory.

- **Zone D (Danger): Shared Code**
  - `packages/citisense_core/` and `packages/citisense_ui/` require coordination.
  - **Rule**: Before editing a shared file, check with the other developer: *"I'm updating the User Model, is that cool?"*

## Feature Branch Workflow

1.  **Never push to `main` directly.**
2.  Create a branch for your feature:
    -   `git checkout -b feature/mobile-login`
    -   `git checkout -b feature/web-dashboard`
3.  Push your branch and open a Pull Request.

## Dependencies

- Apps depend on `packages/citisense_core` and `packages/citisense_ui`.
- If you change a package, you may need to restart your app.
