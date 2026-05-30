---
name: deploy
description: Deploy the finance-tracker app to staging by running tests, building the production bundle, and pushing to the staging server.
---

When the user invokes `/deploy`, perform the following steps in order. Do not skip steps. Do not proceed to the next step if the current one fails.

---

## Step 1 — Run all tests

**Purpose:** Ensure no regressions are being shipped to staging.

**How:**
Run the test suite in non-interactive (CI) mode using Vitest:

```bash
cd /Users/hirenpatel/Desktop/playground/expense-tracker-starter
npm test -- --run
```

The `--run` flag runs tests once and exits (no watch mode). Vitest will print a summary of passed, failed, and skipped tests.

**What to check:**
- All tests must pass (exit code 0).
- Note the total count: passed / skipped / failed.

**Error handling:**
- If any test fails, print the failed test names and their error messages from the output.
- Abort the deployment and tell the user: "Deployment aborted at Step 1 — fix the failing tests and re-run `/deploy`."
- Do not proceed to Step 2.

**If no test runner is configured:**
- If `npm test` exits with "missing script: test", tell the user: "No test runner is configured. Add Vitest (or another test framework) to package.json before deploying, or remove Step 1 from the skill if you want to skip tests."
- Abort the deployment.

---

## Step 2 — Build the production bundle

**Purpose:** Compile and optimise the app for production using Vite.

**How:**
```bash
npm run build
```

Vite will compile the React app, tree-shake unused code, and output optimised assets into the `dist/` directory. After the command completes, verify the output exists and is non-empty:

```bash
du -sh dist/
ls dist/
```

**What to check:**
- The build command exits with code 0.
- The `dist/` directory exists and contains at least `index.html` and an `assets/` folder.
- Note the total bundle size from `du -sh dist/`.

**Error handling:**
- If the build fails, paste the full error output from Vite.
- Common causes: TypeScript errors, missing imports, out-of-memory. Mention the likely cause based on the error message.
- Abort the deployment and tell the user: "Deployment aborted at Step 2 — fix the build error and re-run `/deploy`."
- Do not proceed to Step 3.

---

## Step 3 — Push to staging

**Purpose:** Upload the built `dist/` directory to the staging server so the new version is live.

**How:**
Use `rsync` to sync the local `dist/` directory to the staging server, deleting any files on the server that no longer exist locally:

```bash
rsync -avz --delete dist/ staging:/var/www/finance-tracker/
```

Flags explained:
- `-a` — archive mode: preserves permissions, timestamps, symlinks.
- `-v` — verbose: prints each file being transferred.
- `-z` — compresses data during transfer.
- `--delete` — removes files from staging that were deleted locally (keeps staging clean).

**⚠️ Before running this step:** Check whether the staging destination has been configured. If the rsync target is still the placeholder (`staging:/var/www/finance-tracker/`), stop and tell the user:

> "Staging destination is not configured. Edit `.claude/skills/deploy/SKILL.md` and replace the rsync command in Step 3 with your actual staging target. Examples:
> - `rsync -avz --delete dist/ user@myserver.com:/var/www/finance-tracker/`
> - `aws s3 sync dist/ s3://my-bucket/ --delete`
> - `scp -r dist/* user@myserver.com:/var/www/finance-tracker/`"

**Error handling:**
- If rsync fails with a connection error, tell the user: "Could not reach the staging server. Check that the host is reachable and your SSH key is configured."
- If rsync fails with a permissions error, tell the user: "Permission denied on the staging server. Check that your user has write access to the destination path."
- For any other error, paste the full rsync output.
- In all failure cases, abort and tell the user: "Deployment aborted at Step 3 — the build artifact is ready in `dist/` and has not been pushed. Fix the issue and re-run `/deploy`."

---

## Success output

If all three steps complete without errors, print the following summary:

```
Deployment to staging succeeded.

  Tests:   <X> passed, <Y> skipped, 0 failed
  Bundle:  <size from du -sh dist/>
  Pushed:  dist/ → <staging destination>

The latest build is now live on staging.
```

Replace the placeholders with actual values from the run.

---

## General rules

- Always run the steps in order: tests → build → push. Never skip or reorder.
- Never push to staging if tests are failing.
- Never push to staging if the build failed (there is no valid `dist/` to push).
- If the user asks to skip a step (e.g. "just push, skip tests"), confirm before doing so and warn them of the risk.
