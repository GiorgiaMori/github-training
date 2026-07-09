# Module 6: GitHub Copilot for Bioinformatics Workflows

## Module Title

GitHub Copilot for Bioinformatics Workflows.

Previously you learned: How to coordinate team work with Issues and Projects.

Next you will learn: How to combine workflow habits with reproducibility and open science standards.

## Learning Objectives

- Prompt Copilot effectively for Python, R, and bash tasks.
- Ask Copilot to explain unfamiliar code and assumptions.
- Generate tests and checks for scientific scripts.
- Identify and mitigate common Copilot failure modes.
- Apply privacy and responsible-use safeguards.

## Key Concepts

- Copilot accelerates drafting, not scientific validation.
- Prompt quality strongly affects output quality.
- Validation and testing are mandatory for generated code.
- Data privacy constraints must guide prompt content.
- The day 2 transcript framed Copilot alongside broader AI upskilling, introductory Copilot use, and the need to know when to lean on AI and when not to.

## Step-by-Step Workflow

1. Write a scoped prompt: language, input schema, expected outputs, edge cases.
2. Ask Copilot for a FASTQ header parser in Python.
3. Ask Copilot to generate unit tests for malformed headers.
4. Request an explanation of each regex and assumption.
5. Validate on sample files and compare with known expected results.
6. Document what was accepted, edited, or rejected.

That matches the workshop tone: treat Copilot as a helper for drafting and explanation, then verify the result yourself.

## Instructor Notes / Context

Model responsible usage explicitly. Repeat: Copilot suggestions are drafts, not ground truth. Encourage learners to verify package existence and biological assumptions.

## Common Questions & Misconceptions

- "If it compiles, is it scientifically correct?" No.
- "Can I trust package names Copilot invents?" Always verify against official docs.
- "Can I share any dataset in a prompt?" No, avoid sensitive or restricted data.

## Practice Activity

### Prompt

Use Copilot to draft a script that summarizes variant counts per chromosome from a VCF, then validate results against a manually checked subset.

### Expected Outcome

A working script with tests, documented assumptions, and a short validation note.

### Checklist

- [ ] Prompt specifies format and edge cases.
- [ ] Suggested code reviewed and edited.
- [ ] Tests cover malformed rows and missing values.
- [ ] Validation note records confidence and limits.

## Quick Assessment

1. Why should Copilot output always be validated?
2. Name two common failure modes in scientific contexts.
3. What should a high-quality prompt include?
4. What is one privacy rule for prompting?

### Answer Key

1. Because generated code can be plausible but incorrect.
2. Hallucinated functions and wrong biological format assumptions.
3. Language, input/output schema, constraints, and edge cases.
4. Do not include sensitive or restricted data in prompts.

## Glossary Terms

- Prompt engineering
- Hallucination
- Validation
- Unit test
- Scientific assumption
