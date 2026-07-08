# GitHub Training Site for Life Scientists and Bioinformaticians

Static training website built with MkDocs + Material, ready for GitHub Pages.

## Local setup

1. Create and activate a Python environment.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run local server:
   ```bash
   mkdocs serve
   ```
4. Open the local URL shown in terminal.

## Build command

```bash
mkdocs build --strict
```

## Deployment

- GitHub Actions workflow: `.github/workflows/pages.yml`
- Trigger: push to `main` (or manual workflow dispatch)
- Output: `site/` artifact deployed to GitHub Pages

## Content structure

- `docs/start-here/`
- `docs/modules/` (Modules 1-7)
- `docs/practice-labs/`
- `docs/copilot-playbook/`
- `docs/instructor-resources/`
- `docs/glossary/`, `docs/faq/`, `docs/about/`

## Add a new module

1. Create a folder in `docs/modules/` with `index.md`.
2. Follow this required section order exactly:
   - Module Title
   - Learning Objectives
   - Key Concepts
   - Step-by-Step Workflow
   - Instructor Notes / Context
   - Common Questions & Misconceptions
   - Practice Activity (prompt, expected outcome, checklist)
   - Quick Assessment (3-5 questions + answer key)
   - Glossary Terms (module-specific)
3. Add the page to `nav` in `mkdocs.yml`.
4. Run `mkdocs build --strict` before pushing.

## Trade-offs

- Site is fully static and GitHub Pages friendly.
- No server-side progress tracking by design (client-side checkboxes only).
