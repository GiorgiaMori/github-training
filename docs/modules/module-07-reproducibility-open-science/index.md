# Module 7: Reproducibility, Documentation, and Open Science Practices

## Module Title

Reproducibility, Documentation, and Open Science Practices.

Previously you learned: Responsible Copilot workflows for scientific coding.

Next you will learn: Continue with Practice Labs and instructor-led extensions.

## Learning Objectives

- Apply reproducibility standards to code and documentation.
- Record parameters, environments, and provenance clearly.
- Use GitHub workflows to support transparent science.
- Evaluate project readiness for internal reuse or public release.

## Key Concepts

- Reproducibility requires code, context, and constraints.
- Documentation is a first-class research artifact.
- Open science improves reuse and trust when ethically appropriate.
- Small process habits compound into reliable collaborations.

## Step-by-Step Workflow

1. Add environment instructions (`requirements.txt` or `environment.yml`).
2. Document parameter defaults and expected runtime behavior.
3. Add citation, license, and contribution guidance.
4. Use PR templates to capture rationale and validation evidence.
5. Tag a release and summarize what is reproducible in that snapshot.

## Instructor Notes / Context

Help learners separate reproducibility from raw-data sharing. Emphasize controlled access and ethical constraints while still documenting analysis methods thoroughly.

## Common Questions & Misconceptions

- "Do I need to open-source everything to be reproducible?" No.
- "Is reproducibility only about package versions?" No, assumptions and workflow context matter too.
- "Can Copilot replace documentation work?" It can help draft, but humans must verify completeness.

## Practice Activity

### Prompt

Audit a small analysis repository and add missing reproducibility elements: environment setup, provenance notes, and PR validation checklist.

### Expected Outcome

Repository includes clear run instructions, traceable decisions, and a reproducibility-focused PR merged into main.

### Checklist

- [ ] Environment and dependency instructions are present.
- [ ] Data provenance and assumptions are documented.
- [ ] Release or milestone captures reproducible snapshot.

## Quick Assessment

1. What three things are required for reproducibility besides code?
2. Why document data provenance?
3. What is one open science practice appropriate for GitHub?
4. How do PRs support reproducibility?

### Answer Key

1. Environment, parameters/assumptions, and workflow documentation.
2. It clarifies origin, trust boundaries, and transformation history.
3. Public documentation, issue tracking, and transparent release notes.
4. They preserve rationale, review evidence, and validation history.

## Glossary Terms

- Reproducibility
- Provenance
- Release tag
- License
- Contribution guide
