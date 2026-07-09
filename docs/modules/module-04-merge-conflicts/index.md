# Module 4: Merge Conflicts and Resolution

## Module Title

Merge Conflicts and Resolution.

Previously you learned: How to collaborate through branches, commits, and PRs.

Next you will learn: How to coordinate teamwork with Issues, labels, milestones, and Projects.

## Learning Objectives

- Identify why merge conflicts occur.
- Resolve text conflicts in code and documentation.
- Validate behavior after conflict resolution.
- Apply habits that reduce conflict frequency.

## Key Concepts

- Conflicts happen when overlapping edits cannot be auto-merged.
- Conflict markers show competing change blocks.
- Resolution should preserve correctness, not just remove markers.
- Frequent sync with main reduces conflict size.
- The transcript described a merge conflict as two branches changing the same line in the same file, which is the simplest mental model for learners.

## Step-by-Step Workflow

1. Pull latest `main` into your feature branch.
2. Trigger and inspect a sample conflict in `README.md`.
3. Edit the file to combine the correct scientific details.
4. Remove conflict markers and run quick validation checks.
5. Commit with message: "Resolve README merge conflict".
6. Push and confirm PR status is clean.

This maps closely to the workshop explanation: main is stable, branches diverge, and the merge conflict appears when both branches touch the same text.

## Instructor Notes / Context

Merge conflicts are emotional for beginners. Normalize them as a regular collaboration event, not a mistake.

## Common Questions & Misconceptions

- "Should I always choose incoming changes?" No, choose the scientifically correct final state.
- "Can conflicts only happen in code?" No, docs and config files conflict too.
- "If conflict markers disappear, am I done?" Not until validation checks pass.

## Practice Activity

### Prompt

Resolve a conflict between two edits to pipeline parameter documentation and preserve both valid contributions.

### Expected Outcome

Merged branch keeps accurate parameter values, clear wording, and no conflict artifacts.

### Checklist

- [ ] Conflict markers removed.
- [ ] Combined content is scientifically consistent.
- [ ] Validation commands run successfully.

## Quick Assessment

1. What causes a merge conflict?
2. Why is post-resolution validation required?
3. Name one strategy to reduce conflicts.

### Answer Key

1. Overlapping edits that Git cannot reconcile automatically.
2. Incorrect resolutions can silently break behavior or documentation.
3. Frequent sync, smaller PRs, and clear task boundaries.

## Glossary Terms

- Conflict marker
- Rebase
- Sync
- Resolution
- Validation
