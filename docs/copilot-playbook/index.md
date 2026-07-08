# Copilot Playbook for Scientific Coding

Use this playbook with Module 6 and Practice Labs.

## Core principle

Copilot suggestions are drafts, not ground truth. Validate all scientific assumptions, libraries, and outputs.

## Safe prompting patterns

- State language, input format, and expected output format.
- Request edge-case handling and explicit error messages.
- Ask for tests or validation checks alongside generated code.
- Ask for comments that explain biological assumptions.

## High-value use cases

1. Scaffold small scripts in Python, R, or bash.
2. Explain unfamiliar code line by line.
3. Draft README sections, commit messages, and PR summaries.
4. Generate test stubs and simple data validation checks.
5. Refactor repetitive data wrangling code.

## Domain-specific examples

1. Parse FASTQ headers and extract run/sample metadata.
2. Summarize variant counts by chromosome from a VCF.
3. Batch-rename sequencing files using sample sheet fields.
4. Generate a README for a differential expression pipeline.
5. Draft an Issue template for reproducibility bug reports.

!!! warning "Data privacy"
    Do not paste protected patient data, credentials, or unpublished sensitive datasets into prompts.

## Common failure modes

- Hallucinated package names or function signatures.
- Incorrect assumptions about FASTA/FASTQ/VCF formats.
- Non-reproducible scripts with hidden dependencies.
- Overconfident explanations that skip uncertainty.

## Validation checklist

- I verified package and function docs.
- I tested with representative biological inputs.
- I compared outputs against known expected behavior.
- I documented assumptions and limitations.
