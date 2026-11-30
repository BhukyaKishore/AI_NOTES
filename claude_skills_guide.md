# Claude Skills — A Complete Guide

---

## 1. Why We Need Skills

Claude is a powerful general-purpose AI, but general-purpose doesn't always mean *optimally precise*. Without skills, Claude relies entirely on its training knowledge and whatever instructions exist in the current conversation. This works fine for simple tasks — but it breaks down when:

- A task requires **domain-specific workflows** (e.g., always generating a Word doc in a particular format)
- A task needs **bundled assets** (templates, fonts, reference files) that Claude can't conjure from memory
- You want **consistent, repeatable output** across many conversations
- You need Claude to follow a **multi-step process** without re-explaining it each time
- A task depends on **scripts or tools** that should be executed deterministically

Skills solve this by packaging instructions, reference material, and executable scripts into a reusable unit that Claude can consult on demand — like giving Claude a trained procedure card instead of explaining the procedure from scratch every session.

---

## 2. What Problem Skills Solve

| Problem Without Skills | How Skills Fix It |
|---|---|
| Claude forgets specialized workflows between sessions | Skills persist on the filesystem; Claude reads them when needed |
| Inconsistent output format across runs | Skills define exact output templates and structure |
| Claude improvises tools/libraries it doesn't know well | Skills include reference docs and working code examples |
| Users repeat long instructions every conversation | Skill description auto-triggers the right behavior |
| No way to bundle assets (templates, fonts, icons) | Skills have an `assets/` folder loaded at execution time |
| Hard to test or improve Claude's behavior systematically | Skill creator includes an eval + iteration loop |

In short: **skills turn implicit expertise into an explicit, portable, version-controlled artifact** that Claude can reliably use.

---

## 3. How Skills Work — In Detail

### 3.1 Folder Structure

A skill lives in a named directory. The minimum requirement is a single `SKILL.md` file. Everything else is optional but powerful.

```
skill-name/
├── SKILL.md                  ← Required. The brain of the skill.
│
└── (optional bundled resources)
    ├── scripts/              ← Executable code for deterministic tasks
    │   └── generate.py
    ├── references/           ← Docs loaded into context as needed
    │   ├── aws.md
    │   ├── gcp.md
    │   └── azure.md
    └── assets/               ← Files used in output
        ├── template.docx
        ├── logo.png
        └── fonts/
```

**Where skills live on disk:**

```
/mnt/skills/
├── public/          ← Built-in Anthropic skills (read-only)
│   ├── docx/
│   ├── pdf/
│   ├── pptx/
│   ├── xlsx/
│   └── frontend-design/
├── private/         ← Private skills (read-only)
└── examples/        ← Example/experimental skills
    └── skill-creator/
```

---

### 3.2 Anatomy of SKILL.md

Every `SKILL.md` has two parts:

**Part 1 — YAML Frontmatter (always in context)**

```yaml
---
name: skill-name
description: >
  What this skill does and WHEN Claude should use it.
  This is the triggering mechanism — be specific and a bit "pushy".
  E.g., "Use this whenever the user mentions Word docs, .docx,
  reports, or formatted documents — even if they don't say 'Word'."
---
```

> The `description` field is *the most important part of a skill*. Claude decides whether to read a skill based on this description alone. A vague description = a skill that never triggers.

**Part 2 — Markdown Body (instructions)**

The body contains the actual instructions — workflows, output formats, examples, pointers to reference files, scripts, and anything else Claude needs to execute the skill correctly.

---

### 3.3 Progressive Disclosure (Three-Level Loading)

Skills use a layered loading strategy so that context isn't wasted:

```
Level 1 — Metadata (name + description)
    Always loaded in context (~100 words)
    Used by Claude to decide IF the skill applies

Level 2 — SKILL.md body
    Loaded when the skill triggers (<500 lines ideal)
    Contains the full workflow and instructions

Level 3 — Bundled resources (scripts, references, assets)
    Loaded ON DEMAND when the SKILL.md body tells Claude to
    Can be unlimited in size — scripts can even run without being read
```

This means a large reference library (e.g., `aws.md`, `gcp.md`, `azure.md`) doesn't bloat Claude's context — only the relevant file gets loaded based on what the user is asking.

---

### 3.4 Types of Skills

#### Type A — Instruction-Only Skills
*Just a `SKILL.md` with no extra files.*

Used when the workflow is entirely describable in plain text — no templates, no scripts needed.

```
my-skill/
└── SKILL.md
```

**Best for:** Output formatting rules, communication guidelines, coding standards, writing styles.

---

#### Type B — Reference Skills
*`SKILL.md` + reference documents*

Used when Claude needs to consult detailed documentation that's too large to fit in `SKILL.md` itself.

```
cloud-deploy/
├── SKILL.md          ← Orchestrates which reference to load
└── references/
    ├── aws.md
    ├── gcp.md
    └── azure.md
```

`SKILL.md` says something like: *"Read the relevant reference file from `references/` based on the user's cloud provider."*

**Best for:** Multi-platform skills, API documentation, complex rule sets, large lookup tables.

---

#### Type C — Script-Backed Skills
*`SKILL.md` + executable scripts*

Used when part of the task is better handled by running code than by Claude reasoning through it — file transforms, data processing, format conversions.

```
docx-skill/
├── SKILL.md
└── scripts/
    ├── create_document.py
    └── helpers.py
```

Claude reads `SKILL.md`, which tells it *when and how* to invoke the script via `bash_tool`.

**Best for:** Document generation (docx, pptx, xlsx, pdf), image processing, data pipelines, format conversions.

---

#### Type D — Asset Skills
*`SKILL.md` + assets (templates, fonts, icons)*

Used when Claude's output needs to incorporate pre-made files — like generating a Word doc from a corporate template, or a presentation using brand fonts.

```
branded-report/
├── SKILL.md
└── assets/
    ├── template.docx
    ├── logo.png
    └── fonts/
        └── Inter.ttf
```

**Best for:** Brand-consistent document generation, templated reports, slides with custom design.

---

#### Type E — Full-Stack Skills
*`SKILL.md` + scripts + references + assets*

The most powerful type. Combines all layers.

```
advanced-skill/
├── SKILL.md
├── scripts/
├── references/
└── assets/
```

**Best for:** Complex workflows like the `skill-creator` itself — where you need instructions, supporting docs, runnable scripts, and generated file output all together.

---

### 3.5 When to Use Which Type

| Scenario | Recommended Type |
|---|---|
| Define a writing style or tone | A — Instruction-Only |
| Teach Claude a coding pattern or convention | A — Instruction-Only |
| Claude needs to pick between platform-specific docs | B — Reference |
| Working with large API documentation | B — Reference |
| Generating .docx, .pptx, .xlsx, .pdf files | C — Script-Backed |
| Processing uploaded files (CSV, images) | C — Script-Backed |
| Generating docs using company templates | D — Asset |
| Complex end-to-end workflows | E — Full-Stack |

---

## 4. Demo — A Real Skill in Action

Let's walk through how the built-in **`docx` skill** works when you ask Claude to *"create a project report as a Word document"*.

### Step 1 — Trigger Detection
Claude scans available skill descriptions. The `docx` skill description says:

> *"Use whenever the user wants to create, read, edit, or manipulate Word documents (.docx files)... If the user asks for a 'report', 'memo', 'letter', or 'template' as a Word or .docx file, use this skill."*

→ Claude matches "project report as a Word document" → **skill triggers**.

### Step 2 — SKILL.md is Loaded
Claude reads `/mnt/skills/public/docx/SKILL.md`. It finds:
- Which Python library to use (`python-docx`)
- How to structure the document
- How to apply headings, tables, and styles
- Where to save the output (`/mnt/user-data/outputs/`)

### Step 3 — Script Execution
The skill instructs Claude to write and run a Python script using `bash_tool`:

```python
from docx import Document

doc = Document()
doc.add_heading('Project Report', 0)
doc.add_paragraph('Executive Summary...')
doc.save('/mnt/user-data/outputs/project_report.docx')
```

### Step 4 — Output Delivered
Claude calls `present_files` with the output path, and the user gets a downloadable `.docx` file.

---

## 5. Best Practices

### Writing Skills

- **Make the description specific and "pushy"** — Claude undertriggers by default. Tell it explicitly: *"Use this even if the user doesn't mention X by name."*
- **Keep SKILL.md under 500 lines** — If it's getting long, offload detail into `references/` files with clear pointers from `SKILL.md`.
- **Use imperative language** — Say "Read the reference file before writing code", not "You might want to check the reference file."
- **Explain the *why*, not just the *what*** — Skills that explain rationale are more robust across edge cases than pure checklists.
- **Include concrete output format templates** — Don't leave format to interpretation; show the exact structure.

### Organizing Resources

- Use `references/` for large docs — don't paste everything into `SKILL.md`.
- Name reference files by variant (e.g., `aws.md`, `gcp.md`) so Claude loads only what's relevant.
- Use `assets/` for files Claude shouldn't generate — templates, logos, fonts.
- Use `scripts/` for deterministic operations — file transforms, data extraction.

### Testing and Iterating

- Write 2–3 realistic test prompts after drafting a skill — test it the way a real user would phrase it.
- Always check: does the skill actually *trigger*? A skill that doesn't trigger does nothing.
- Iterate the `description` field first if triggering is inconsistent — it's the most impactful lever.
- Use the `skill-creator` skill to run structured evals and improve skills systematically.

### Naming Conventions

- Skill directories use **kebab-case**: `my-skill/`, `cloud-deploy/`, `frontend-design/`
- Scripts use **snake_case**: `create_document.py`, `run_eval.py`
- Reference files named by **domain/variant**: `aws.md`, `mobile.md`, `dark-mode.md`

---

*This document covers the Claude Skills system as understood from the `skill-creator` skill and the public skill library. For hands-on creation, use the `skill-creator` skill directly in conversation.*
