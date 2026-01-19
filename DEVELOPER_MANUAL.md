# Citisense Developer Manual

This guide explains how to work with the Citisense repo effectively.

---

## Part 1: GitHub Workflow

### 0. Git Dictionary (The Multiverse Edition)
*   **Main**: **The "Sacred Timeline"**. This is the one true reality where the official code lives. We never mess with it directly or we risk breaking the universe.
*   **Branch**: **"Parallel Universe"**. You create a divergent timeline to experiment in. You can destroy this universe, blow it up, or mess it up, and the Sacred Timeline remains untouched.
*   **Add**: **"Choosing Memories"**. You pick which specific changes you want to include in your next time capsule.
*   **Commit**: **"Save Point / Time Anchor"**. You freeze a moment in time. You can always travel back to this exact moment if you mess up the future.
*   **Push**: **"Upload to the Multiverse"**. Sending your parallel universe updates to the central hub (GitHub) so others can verify them.
*   **Pull**: **"Syncing Timelines"**. Updating your parallel universe with the latest events that happened in the Sacred Timeline.
*   **Review**: **"Council of Time-Keepers"**. A teammate checks your parallel universe to ensure it won't cause a paradox (bugs) before allowing it to join the main flow.
*   **Merge**: **"Converging Timelines"**. Your parallel universe is combined into the Sacred Timeline. Your changes become the new reality for everyone.

### 1. New to the Project? (Cloning)
If you don't have the project yet, run this in your terminal:
```bash
git clone <YOUR_GITHUB_REPO_URL>
cd citisense
```

### 2. Starting a New Task

**Why create a branch?**
*   **Protection**: Keeps `main` safe and strictly for working/production code.
*   **Isolation**: If you break something on your branch, you don't break the app for everyone else.
*   **Organization**: Keeps your specific feature changes grouped together.

**NEVER** work directly on `main`. Always create a branch.
```bash
# 1. Update your local main first
git checkout main
git pull origin main

# 2. Create your new branch
# Naming Convention: feature/your-feature-name OR fix/bug-name
git checkout -b feature/login-page
```

### 3. Saving Your Work
```bash
git add .
git commit -m "Added login screen layout"
```

### 4. Pushing Changes

**Checklist: When should I push?**
*   [ ] **Backup**: You want to save your progress to the cloud (do this often!).
*   [ ] **Switching**: You are switching devices (Desktop to Laptop).
*   [ ] **Review**: You are done and ready to create a Pull Request.
*   [ ] **Verification**: You checked that the app actually runs locally.

To save your work to GitHub:
```bash
# The first time you push a new branch:
git push -u origin feature/login-page

# Afterwards, just:
git push
```

### 5. Review & Merge (Pull Requests)
**Do we really need this? YES.**

Branches protect us from *conflicts*, but Reviews protect us from **Bugs**.
1.  Go to GitHub -> "Compare & pull request".
2.  **Request Review**: Ask the other developer to check your code.
    *   *Why?* Even if it runs on your machine, you might have left broken code. The reviewer acts as the final **Gatekeeper of the Sacred Timeline**.
3.  Once approved, click **"Squash and merge"**.
    *   **This IS "Pushing to Main"**. When you click this button, GitHub takes your code and pushes it into the `main` branch for you.
    *   *Note: We never run `git push origin main` from our laptops. We let GitHub do it.*

### 6. Managing Conflicts
If you try to merge and GitHub says "Conflict":
1.  **Don't Panic.**
2.  On your local machine:
    ```bash
    git checkout feature/login-page
    git pull origin main  # Pulls the latest main into your branch
    ```
3.  VS Code will show the conflicting files (Red filename).
4.  Open the file. Look for `<<<<<<< HEAD` and `>>>>>>> main`.
5.  Choose "Accept Current Change" (Yours) or "Accept Incoming Change" (Theirs), or edit manually to combine both.
6.  Save the file.
7.  `git add .`
8.  `git commit -m "Fixed merge conflict"`
9.  `git push`

---

## Part 2: How to Run the Apps (The Fast Way)

**Citizen Mobile (Android):**
```bash
cd apps/citizen_mobile
flutter run
```

**Citizen Web (Chrome):**
```bash
cd apps/citizen_web
flutter run -d chrome
```

**Admin Desktop (Windows):**
```bash
cd apps/admin_desktop
flutter run -d windows
```
