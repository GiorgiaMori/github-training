# Module 2: Repository Tour and README for Scientific Projects

## Module Title

Repository Tour and README for Scientific Projects.

Previously you learned: Core Git/GitHub concepts and creating your first repository.

Next you will learn: Branching, meaningful commits, and pull request workflows.

## Learning Objectives

- Organize a scientific repository with clear directory roles.
- Draft a README that supports reproducibility and onboarding.
- Identify metadata and documentation needed by collaborators.
- Distinguish raw data references from code and derived results.

## Key Concepts

- Predictable structure reduces collaboration friction.
- README is a project contract for users and contributors.
- Documentation should state assumptions, dependencies, and run steps.
- Large or sensitive data should not be committed to Git directly.
- The transcript explicitly called out the profile README and repository organization as examples of learning by doing.

## Step-by-Step Workflow

1. Create folders: `src/`, `docs/`, `results/`, `config/`.
2. Add `README.md` sections: overview, setup, usage, expected outputs, citation.
3. Add a lightweight `data/README.md` describing where raw data is stored.
4. Commit with message: "Add repository scaffold and README".
5. Push and verify rendered README on GitHub.

For a life science project, this could be a repository for a differential expression analysis or a FASTQ processing pipeline.

## Instructor Notes / Context

Show one strong and one weak README. Ask learners to identify missing reproducibility details such as software versions and parameter defaults.

## Common Questions & Misconceptions

- "Can I put everything in one folder?" You can, but structure improves maintainability.
- "Is README only for open-source projects?" No, internal lab projects benefit equally.
- "Should I store processed results in Git?" Small, representative outputs are fine; avoid large binaries.

## Practice Activity

### Prompt

Improve a minimal README for a differential expression workflow by adding setup steps, input files, and expected deliverables.

### Expected Outcome

README includes actionable run instructions and a newcomer can understand the project without verbal explanation.

### Checklist

- [ ] Project purpose is explicit.
- [ ] Setup steps are reproducible.
- [ ] Inputs/outputs are clearly documented.

## Quick Assessment

1. Name two sections every scientific README should include.
2. Why should data storage strategy be documented?
3. What is one benefit of a clear folder structure?

### Answer Key

1. Overview and reproducible setup/usage instructions.
2. It clarifies access, privacy, and reproducibility boundaries.
3. It makes onboarding and review faster.

## Glossary Terms

- README
- Repository scaffold
- Dependency
- Output artifact
- Onboarding
