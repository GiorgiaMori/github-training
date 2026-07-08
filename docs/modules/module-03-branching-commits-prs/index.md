# Module 3: Branching, Commits, Pull Requests in Team Science

## Module Title

Branching, Commits, Pull Requests in Team Science.

Previously you learned: How to structure repositories and create documentation that supports reuse.

Next you will learn: How to resolve merge conflicts safely and calmly.

## Learning Objectives

- Create feature branches for isolated work.
- Write commit messages that explain scientific intent.
- Open pull requests with clear scope and review context.
- Respond to review feedback and update a PR.

## Key Concepts

- Branches protect main from incomplete work.
- Commit quality improves review speed.
- Pull requests create auditable scientific discussion.
- Review comments should be addressed with evidence and updates.

## Step-by-Step Workflow

1. Create a branch: `feature/add-qc-summary-script`.
2. Add a script that computes basic read count statistics.
3. Commit in small units with intent-focused messages.
4. Push branch and open a pull request.
5. Request review and address one comment with a follow-up commit.
6. Merge after approval.

## Instructor Notes / Context

Use role-play: one learner authors, one reviews. Encourage reviewers to ask for clarity on assumptions, not only syntax changes.

## Common Questions & Misconceptions

- "Can I keep committing to a PR after it is open?" Yes.
- "Does one PR need one commit?" Not required; logical commits are preferred.
- "Should I merge my own PR immediately?" Usually wait for at least one review in team settings.

## Practice Activity

### Prompt

Create a branch that adds a script to summarize gene counts and open a PR describing data assumptions and limitations.

### Expected Outcome

A merged PR with review discussion, updated code, and clear commit history.

### Checklist

- [ ] Branch name reflects task scope.
- [ ] PR description includes scientific context.
- [ ] Review feedback was addressed before merge.

## Quick Assessment

1. Why use a branch instead of committing directly to main?
2. What makes a good PR description?
3. How should you handle review feedback you disagree with?
4. Why are small commits useful?

### Answer Key

1. It isolates work and protects stable history.
2. Clear scope, rationale, test notes, and assumptions.
3. Discuss with evidence and update collaboratively.
4. They simplify review and rollback.

## Glossary Terms

- Feature branch
- Pull request
- Reviewer
- Approval
- Merge
