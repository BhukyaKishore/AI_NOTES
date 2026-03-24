# Claude Skills — Complete Developer Guide

A deep-dive reference covering every aspect of Claude Code skills: what they are, how they work, how to build them, and how to use them effectively in your development workflow.

---

## Table of Contents

1. [What Are Skills?](#1-what-are-skills)
2. [Skills vs Commands vs Agents](#2-skills-vs-commands-vs-agents)
3. [Anatomy of a Skill](#3-anatomy-of-a-skill)
4. [SKILL.md — The Core File](#4-skillmd--the-core-file)
5. [Frontmatter Reference](#5-frontmatter-reference)
6. [Bundled Resources](#6-bundled-resources)
7. [Progressive Disclosure System](#7-progressive-disclosure-system)
8. [Invocation Modes](#8-invocation-modes)
9. [Arguments & Dynamic Context](#9-arguments--dynamic-context)
10. [Skill Organization Patterns](#10-skill-organization-patterns)
11. [Real-World Use Cases](#11-real-world-use-cases)
12. [Creating a Skill Step by Step](#12-creating-a-skill-step-by-step)
13. [Skills Inside Plugins](#13-skills-inside-plugins)
14. [Best Practices](#14-best-practices)
15. [Quick Reference Card](#15-quick-reference-card)

---

## 1. What Are Skills?

Skills are **modular, self-contained packages that extend Claude's capabilities** by providing specialized knowledge, workflows, tool integrations, and reusable assets.

Think of them as *onboarding guides for specific domains* — they transform Claude from a general-purpose assistant into a specialized agent equipped with procedural knowledge that no model can fully possess out of the box.

### Core Idea

When you repeatedly tell Claude "first do X, then Y, then run Z script, and follow these patterns" — that recurring instruction set is a perfect candidate for a skill. Package it once, and Claude applies it automatically whenever the context matches.

### What Skills Provide

| Type | What It Is | Example |
|------|-----------|---------|
| **Specialized workflows** | Multi-step procedures for specific domains | Deployment checklist, PR review process |
| **Tool integrations** | Instructions for working with specific APIs or file formats | BigQuery SQL patterns, Prisma migrations |
| **Domain expertise** | Company-specific schemas, business logic, policies | Internal API docs, coding standards |
| **Bundled resources** | Scripts, references, templates for complex tasks | PDF rotation script, React component template |

### Where Skills Live

**Global skills** (available in all projects):
```
~/.claude/skills/<skill-name>/SKILL.md
```

**Project-local skills** (only for the current project):
```
.claude/skills/<skill-name>/SKILL.md
```

**Plugin skills** (distributed as part of a plugin):
```
<plugin-root>/skills/<skill-name>/SKILL.md
```

---

## 2. Skills vs Commands vs Agents

Understanding when to use each component type is critical.

| Feature | **Skill** | **Command** | **Agent** |
|---------|----------|------------|---------|
| **Who invokes it** | Claude automatically OR user with `/` | User explicitly with `/` | Claude spawns it as a subprocess |
| **Purpose** | Provides knowledge/guidance/workflow | Triggers a specific action | Autonomous task execution |
| **Lives in** | `skills/` directory | `commands/` directory | `agents/` directory |
| **Execution model** | Loaded into Claude's context | Prompt expansion / instruction | Separate Claude process |
| **Best for** | Domain expertise, repeatable workflows | User-triggered tasks | Parallel or complex multi-step tasks |

### Mental Model

- **Skills** = Claude's internal knowledge upgrade ("know how to do X")
- **Commands** = User-facing shortcuts ("/deploy staging")
- **Agents** = Specialized subcontractors Claude hires for specific jobs

---

## 3. Anatomy of a Skill

Every skill is a directory with a required `SKILL.md` and optional supporting resources.

### Minimal Skill

```
my-skill/
└── SKILL.md          ← required, everything else is optional
```

### Full Skill

```
my-skill/
├── SKILL.md              ← main skill definition (required)
├── references/           ← documentation loaded on demand
│   ├── api-schema.md
│   └── patterns.md
├── examples/             ← code samples and templates
│   ├── basic-example.ts
│   └── advanced-example.ts
├── scripts/              ← executable helper code
│   ├── validate.sh
│   └── generate.py
└── assets/               ← output files (templates, images, boilerplate)
    ├── component-template.tsx
    └── logo.png
```

---

## 4. SKILL.md — The Core File

`SKILL.md` has two sections: **YAML frontmatter** (metadata) and **Markdown body** (instructions).

```markdown
---
name: my-skill
description: This skill should be used when the user asks to "do X", "help with Y", or mentions Z.
version: 1.0.0
---

# My Skill

Brief description of what this skill does.

## When To Use This Skill

- Situation A
- Situation B

## Workflow

1. First, do this
2. Then, do that
3. Reference [patterns](references/patterns.md) for edge cases
4. Run `bash scripts/validate.sh` to verify output
```

### Writing Style for SKILL.md

Write in **imperative/infinitive form** (verb-first), not second person. This is read by another Claude instance, not a human.

| Avoid | Prefer |
|-------|--------|
| "You should check the schema" | "Check the schema before writing queries" |
| "If you need to rotate a PDF" | "To rotate a PDF, use `scripts/rotate_pdf.py`" |
| "I recommend using this pattern" | "Use this pattern for consistency" |

---

## 5. Frontmatter Reference

These are all supported YAML frontmatter fields in `SKILL.md`:

### Required Fields

#### `name`
```yaml
name: my-skill
```
- Unique identifier for the skill
- Used for user invocation: `/my-skill`
- kebab-case recommended
- Must be unique among all installed skills

#### `description`
```yaml
description: This skill should be used when the user asks to "deploy the app", mentions "CI/CD", or needs help with deployment workflows.
```
- **This is the most critical field** — it's what Claude reads to decide whether to auto-invoke the skill
- Write in third person: "This skill should be used when..."
- Include specific trigger phrases, keywords, and topic areas
- Be specific rather than generic

**Good description patterns:**
```yaml
# Specific with example phrases
description: This skill should be used when the user asks to "generate a migration", "add a database table", or discusses schema changes. Handles Prisma migration creation with validation.

# With keyword domains
description: Create OpenAPI documentation for REST endpoints. Use when documenting API routes, writing swagger specs, or generating endpoint documentation.
```

**Bad description patterns:**
```yaml
# Too vague
description: Helps with database stuff.

# Missing trigger signals
description: A skill for advanced users who know what they want.
```

### Optional Fields

#### `version`
```yaml
version: 1.2.0
```
- Follows semantic versioning (MAJOR.MINOR.PATCH)
- Useful for tracking iteration of the skill

#### `license`
```yaml
license: MIT
# or reference to a full license file
license: Complete terms in LICENSE.txt
```

#### `disable-model-invocation`
```yaml
disable-model-invocation: true
```
- **When `true`**: Only the user can invoke this skill with `/skill-name`; Claude will NOT auto-trigger it
- **Use case**: Skills with side effects (file writes, network calls, deploys, sends)
- Prevents Claude from accidentally running destructive operations

#### `user-invocable`
```yaml
user-invocable: false
```
- **When `false`**: Only Claude can auto-invoke this skill; user cannot call it with `/skill-name`
- **Use case**: Background knowledge that Claude applies silently (coding conventions, project patterns)

#### `allowed-tools`
```yaml
allowed-tools: Read, Grep, Glob
```
- Restricts which Claude tools are available when this skill runs
- Comma-separated list of tool names
- **Use case**: Security-sensitive skills that should only read, not write

#### `context`
```yaml
context: fork
```
- `fork`: Runs the skill in an isolated subagent context (separate from main conversation)
- **Use case**: Long-running tasks, PR reviews, analysis that shouldn't pollute the main conversation

#### `agent`
```yaml
agent: Explore
```
- Specifies which agent type to use when `context: fork` is set
- Works in combination with `context: fork`

### Full Frontmatter Example

```yaml
---
name: create-migration
description: Create a database migration. Use when the user asks to "add a table", "create a migration", "update the schema", or discusses Prisma schema changes.
version: 2.1.0
disable-model-invocation: true
allowed-tools: Read, Write, Bash, Glob
---
```

---

## 6. Bundled Resources

Resources are optional files that live alongside `SKILL.md`. They follow a **progressive loading** model — only loaded when Claude determines they are needed.

### `scripts/` — Executable Code

**Purpose**: Deterministic, reusable code that Claude would otherwise rewrite every time.

**When to include**:
- The same code is generated repeatedly (PDF rotation, image processing, data transformation)
- Reliability matters more than flexibility
- The script is complex enough to get wrong from memory

**Benefits**:
- Token-efficient: can be executed without reading into context
- Deterministic: same result every time
- Fast: no regeneration needed

**Examples**:
```
scripts/
├── rotate_pdf.py          # PDF manipulation
├── validate-migration.sh  # Database validation
├── generate-report.py     # Report generation
└── check-prereqs.sh       # Environment checks
```

**Referencing in SKILL.md**:
```markdown
To rotate the PDF, run:
`python scripts/rotate_pdf.py <input.pdf> <degrees>`
```

### `references/` — Documentation

**Purpose**: Detailed documentation loaded into context as needed — schemas, API docs, patterns, company policies.

**When to include**:
- Domain knowledge that Claude would need to look up otherwise
- Database schemas, API specifications
- Project-specific patterns and conventions
- Policies, compliance rules, checklists

**Best practices**:
- Keep SKILL.md lean — put detail here
- If files are large (>10k words), add grep search patterns in SKILL.md
- Never duplicate information between SKILL.md and references files

**Examples**:
```
references/
├── schema.md              # Database table schemas
├── api-docs.md            # Internal API specification
├── coding-standards.md    # Team conventions
└── security-checklist.md  # Security review criteria
```

**Referencing in SKILL.md**:
```markdown
Before writing queries, check the schema in [references/schema.md](references/schema.md).
For authentication patterns, see [references/api-docs.md](references/api-docs.md#auth).
```

### `assets/` — Output Files

**Purpose**: Files that become part of Claude's output — templates, boilerplate, images, fonts.

**When to include**:
- Boilerplate code that gets copied and modified
- Template files that fill in with context
- Brand assets (logos, fonts) needed in the output
- Starter projects and scaffolding

**Key distinction**: Assets are NOT loaded into context. Claude copies or modifies them as output.

**Examples**:
```
assets/
├── react-component.tsx.template   # Component boilerplate
├── openapi-template.yaml          # API doc template
├── hello-world/                   # Complete starter project
│   ├── index.html
│   ├── app.js
│   └── styles.css
└── logo.png                       # Brand asset
```

**Referencing in SKILL.md**:
```markdown
Copy `assets/react-component.tsx.template` to the target location.
Replace `{{ComponentName}}` with the PascalCase name.
Replace `{{component-name}}` with the kebab-case name.
```

### `examples/` — Code Samples

**Purpose**: Reference implementations Claude uses to match existing patterns.

**When to include**:
- Project follows specific testing patterns (match style exactly)
- There are "right ways" to do something in the codebase
- Showing desired output format

**Examples**:
```
examples/
├── unit-test.ts           # How unit tests should look
├── integration-test.ts    # Integration test pattern
└── api-handler.ts         # Standard API handler shape
```

---

## 7. Progressive Disclosure System

Skills use a three-level loading system to keep context window usage efficient:

```
Level 1: Metadata (name + description)
         ─────────────────────────────
         Always in context | ~100 words
         Used to decide: "Should this skill activate?"

                  ↓ (skill activates)

Level 2: SKILL.md body
         ─────────────
         Loaded when skill triggers | Keep under 5,000 words
         Contains: workflow, instructions, references to resources

                  ↓ (as needed)

Level 3: Bundled resources
         ────────────────
         Loaded on demand | No size limit for scripts
         references/, examples/, scripts/, assets/
```

### Practical Implications

- **Keep SKILL.md under ~5,000 words** — it all enters the context window at once
- **Move large content to `references/`** — only loaded when Claude decides it's needed
- **Scripts can be any size** — they can be executed without being read into context
- **Never duplicate** between SKILL.md and references files

---

## 8. Invocation Modes

Skills can be invoked in multiple ways, controlled by frontmatter settings.

### Default (Both Modes)

```yaml
# No special settings = user can invoke AND Claude auto-invokes
---
name: api-doc
description: Generate OpenAPI docs when documenting endpoints.
---
```

| Invocation | How |
|-----------|-----|
| User-triggered | `/api-doc <endpoint-path>` |
| Auto-triggered | Claude detects "document this endpoint" in conversation |

### User-Only (`disable-model-invocation: true`)

```yaml
---
name: deploy-app
description: Deploy the application to the specified environment.
disable-model-invocation: true
---
```

- User MUST explicitly type `/deploy-app production`
- Claude will NOT auto-run this even if the context matches
- **Best for**: Deploys, sends, deletes, file writes, anything with side effects

### Claude-Only (`user-invocable: false`)

```yaml
---
name: project-conventions
description: Code style and patterns for this project. Apply when writing or reviewing code.
user-invocable: false
---
```

- Claude silently applies this knowledge in the background
- User cannot invoke it directly
- **Best for**: Coding conventions, naming rules, architectural patterns

### Invocation Decision Table

| Setting | User `/skill` | Claude auto | Use When |
|---------|:---:|:---:|---------|
| (default) | ✓ | ✓ | General-purpose skills |
| `disable-model-invocation: true` | ✓ | ✗ | Destructive or side-effect operations |
| `user-invocable: false` | ✗ | ✓ | Background knowledge/conventions |

---

## 9. Arguments & Dynamic Context

### `$ARGUMENTS` — User-Supplied Input

When a user invokes `/skill-name some arguments here`, everything after the skill name is the arguments.

**In SKILL.md**, reference it with `$ARGUMENTS`:
```markdown
Generate OpenAPI documentation for the endpoint at $ARGUMENTS.

1. Read the endpoint code
2. Extract path, method, parameters
3. Fill in the template
```

If `$ARGUMENTS` doesn't appear in the skill body, it's appended as:
```
ARGUMENTS: <value>
```

**Examples**:

| User types | `$ARGUMENTS` value |
|-----------|-------------------|
| `/api-doc /users/:id` | `/users/:id` |
| `/create-migration add users table` | `add users table` |
| `/deploy staging` | `staging` |

### `!`command`` — Dynamic Context Injection

Use backtick-wrapped commands preceded by `!` to inject live shell output directly into the skill at invocation time. The command runs before Claude sees the skill content.

```markdown
---
name: release-notes
description: Generate release notes from commits since last tag.
disable-model-invocation: true
---

## Current State
- Current branch: !`git branch --show-current`
- Last tag: !`git describe --tags --abbrev=0`
- Commits since last tag: !`git log $(git describe --tags --abbrev=0)..HEAD --oneline`

Generate release notes from the commits above:
1. Group by type (feat, fix, docs)
2. Write user-friendly descriptions
3. Highlight breaking changes
```

**Use cases for dynamic context**:
- Git state (branch, status, recent commits)
- Environment info (node version, OS)
- File listings (directory contents)
- API health checks
- Database connection status

---

## 10. Skill Organization Patterns

### Topic-Based (Knowledge Skills)

One skill per knowledge domain. Good for reference skills that Claude auto-applies.

```
skills/
├── api-design/
│   └── SKILL.md           # REST API design patterns
├── error-handling/
│   └── SKILL.md           # Error handling conventions
├── performance/
│   └── SKILL.md           # Performance optimization guidance
└── security/
    └── SKILL.md           # Security review checklist
```

### Tool-Based (Technology Skills)

One skill per technology. Good for tool-specific expertise.

```
skills/
├── docker/
│   ├── SKILL.md
│   └── references/dockerfile-best-practices.md
├── kubernetes/
│   ├── SKILL.md
│   └── examples/deployment.yaml
└── terraform/
    ├── SKILL.md
    └── scripts/validate-config.sh
```

### Workflow-Based (Process Skills)

One skill per workflow. Good for multi-step company-specific processes.

```
skills/
├── code-review-workflow/
│   ├── SKILL.md
│   └── references/
│       ├── checklist.md
│       └── standards.md
├── deployment-workflow/
│   ├── SKILL.md
│   └── scripts/
│       ├── pre-deploy.sh
│       └── post-deploy.sh
└── onboarding-workflow/
    ├── SKILL.md
    └── scripts/check-prerequisites.sh
```

### Rich Resource Skill (Complex Domain)

For domains requiring multiple resource types:

```
skills/
└── api-testing/
    ├── SKILL.md              # ~1500 words overview
    ├── references/
    │   ├── rest-api-guide.md
    │   ├── graphql-guide.md
    │   └── authentication.md
    ├── examples/
    │   ├── basic-test.js
    │   ├── authenticated-test.js
    │   └── integration-test.js
    ├── scripts/
    │   ├── run-tests.sh
    │   └── generate-report.py
    └── assets/
        └── test-template.json
```

---

## 11. Real-World Use Cases

### Use Case 1: Database Migration Generator

**Problem**: Every time you need a Prisma migration, you tell Claude the same set of steps and validation commands.

```
.claude/skills/create-migration/
├── SKILL.md
└── scripts/
    └── validate-migration.sh
```

**SKILL.md**:
```yaml
---
name: create-migration
description: Create a Prisma database migration. Use when the user asks to "add a table", "create a migration", "update the schema", or modify database models.
disable-model-invocation: true
allowed-tools: Read, Write, Bash
---

Create a migration for: $ARGUMENTS

1. Generate migration file in `prisma/migrations/` with timestamp prefix: `YYYYMMDDHHMMSS_description`
2. Include both `up` and `down` functions
3. Follow existing migration patterns in the `prisma/migrations/` directory
4. Run validation: `bash ~/.claude/skills/create-migration/scripts/validate-migration.sh`
5. Report any validation issues found
```

**Invocation**: `/create-migration add users table with email and role`

---

### Use Case 2: React Component Scaffolder

**Problem**: New components always need the same boilerplate: component file, test file, Storybook story.

```
.claude/skills/new-component/
├── SKILL.md
└── templates/
    ├── component.tsx.template
    ├── component.test.tsx.template
    └── component.stories.tsx.template
```

**SKILL.md**:
```yaml
---
name: new-component
description: Scaffold a new React component with tests and Storybook story. Use when creating a new UI component.
disable-model-invocation: true
---

Create component: $ARGUMENTS

Use templates in [templates/](templates/) directory:
1. Generate `src/components/{{ComponentName}}/{{ComponentName}}.tsx` from `component.tsx.template`
2. Generate `src/components/{{ComponentName}}/{{ComponentName}}.test.tsx` from `component.test.tsx.template`
3. Generate `src/components/{{ComponentName}}/{{ComponentName}}.stories.tsx` from `component.stories.tsx.template`
4. Export from `src/components/index.ts`

Replace `{{ComponentName}}` with PascalCase name.
Replace `{{component-name}}` with kebab-case name.
```

**Invocation**: `/new-component UserProfileCard`

---

### Use Case 3: PR Review Against Project Checklist

**Problem**: Code review always needs to check the same company-specific items.

```
.claude/skills/pr-check/
├── SKILL.md
└── checklist.md
```

**SKILL.md**:
```yaml
---
name: pr-check
description: Review a PR against the project checklist. Use when the user asks to "review this PR" or "check the pull request".
disable-model-invocation: true
context: fork
---

## PR Context
- Diff: !`gh pr diff`
- Description: !`gh pr view`
- Changed files: !`gh pr diff --name-only`

Review the PR against [checklist.md](checklist.md).

For each checklist item, mark ✅ Pass or ❌ Fail with explanation.
Provide a summary with blocking vs non-blocking issues.
```

**Invocation**: `/pr-check`

---

### Use Case 4: Project Coding Conventions (Silent Background Skill)

**Problem**: Claude writes code inconsistently — sometimes uses `any` types, sometimes uses exceptions instead of Result types.

```
.claude/skills/conventions/
└── SKILL.md
```

**SKILL.md**:
```yaml
---
name: conventions
description: Code style and patterns for this TypeScript project. Apply these conventions when writing or reviewing any code.
user-invocable: false
---

## Naming
- React components: PascalCase
- Utilities/functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case

## Patterns
- Use `Result<T, E>` for fallible operations, never throw
- Prefer composition over inheritance
- All API responses use `{ data, error, meta }` shape
- Zod for all external data validation

## Forbidden
- No `any` types (use `unknown` + type guards)
- No `console.log` in committed code
- No synchronous file I/O in handlers
- No mutations of function arguments
```

This skill loads automatically whenever Claude writes code — no invocation needed.

---

### Use Case 5: Release Notes Generator

```yaml
---
name: release-notes
description: Generate formatted release notes from git history. Use when preparing a release or changelog.
disable-model-invocation: true
---

## Git Context
- Last tag: !`git describe --tags --abbrev=0`
- Commits since last tag: !`git log $(git describe --tags --abbrev=0)..HEAD --oneline`

Generate release notes:
1. Group commits by type (feat, fix, docs, refactor, test)
2. Write user-friendly descriptions (not just commit messages)
3. Highlight breaking changes with ⚠️
4. Format as markdown for CHANGELOG.md
```

**Invocation**: `/release-notes`

---

### Use Case 6: BigQuery Analyst (Schema Reference)

**Problem**: Every BigQuery query requires knowing the table schemas and relationships.

```
.claude/skills/bigquery/
├── SKILL.md
└── references/
    ├── schema.md        # All table schemas
    └── relationships.md # FK relationships and common joins
```

**SKILL.md**:
```yaml
---
name: bigquery
description: Write and optimize BigQuery SQL queries. Use when the user asks questions about data, wants SQL queries, or mentions BigQuery.
---

Write BigQuery SQL queries for: $ARGUMENTS

Before writing any query:
1. Check [references/schema.md](references/schema.md) for available tables and columns
2. Review [references/relationships.md](references/relationships.md) for correct JOIN conditions
3. Follow BigQuery best practices (partition pruning, avoid SELECT *)

Output the query with an explanation of what it does.
```

---

### Use Case 7: API Documentation Generator

```
.claude/skills/api-doc/
├── SKILL.md
└── openapi-template.yaml
```

**SKILL.md**:
```yaml
---
name: api-doc
description: Generate OpenAPI documentation for an API endpoint. Use when documenting routes, writing swagger specs, or adding API documentation.
disable-model-invocation: true
---

Generate OpenAPI documentation for the endpoint at: $ARGUMENTS

Use the template in [openapi-template.yaml](openapi-template.yaml) as the structure.

1. Read the endpoint source code
2. Extract: path, HTTP method, parameters (path/query/body), request schema, response schemas, error codes
3. Fill in the template with actual values
4. Output the completed YAML block
```

---

### Use Case 8: Environment Setup for New Developers

```
.claude/skills/setup-dev/
├── SKILL.md
└── scripts/
    └── check-prerequisites.sh
```

**SKILL.md**:
```yaml
---
name: setup-dev
description: Set up development environment for new contributors. Use when someone asks how to set up the project or get started.
disable-model-invocation: true
---

Set up the development environment:

1. Check prerequisites: `bash ~/.claude/skills/setup-dev/scripts/check-prerequisites.sh`
2. Install dependencies: `npm install`
3. Copy environment template: `cp .env.example .env`
4. Fill in required values in `.env` (ask the user which values they have)
5. Set up database: `npm run db:setup`
6. Run seed data: `npm run db:seed`
7. Verify: `npm test`

Report any issues at each step before proceeding.
```

---

## 12. Creating a Skill Step by Step

### Step 1: Identify the Need

Ask yourself:
- Am I telling Claude the same instructions repeatedly?
- Is there domain knowledge Claude keeps getting wrong?
- Is there a workflow with specific steps I want to standardize?
- Are there company-specific patterns, schemas, or templates Claude should know?

### Step 2: Understand Concrete Examples

Before writing the skill, define 3-5 concrete example inputs:
- "What would a user type to trigger this?"
- "What should Claude do differently with this skill than without it?"

### Step 3: Plan Resources

For each example, identify what reusable content would help:
- Would a script avoid repetitive code generation? → `scripts/`
- Is there reference documentation Claude needs? → `references/`
- Are there templates to copy? → `assets/`
- Are there example patterns to match? → `examples/`

### Step 4: Create the Directory Structure

```bash
mkdir -p .claude/skills/my-skill/references
mkdir -p .claude/skills/my-skill/scripts
mkdir -p .claude/skills/my-skill/assets
```

### Step 5: Write SKILL.md

Focus on:
1. A clear, specific **description** with trigger phrases
2. A concise **purpose** statement
3. **When to use** section
4. Step-by-step **workflow** (in imperative form)
5. References to all bundled resources

### Step 6: Add Bundled Resources

Create referenced scripts, documentation, and templates.

### Step 7: Test the Skill

- Test auto-invocation: describe a task that matches the description, see if Claude picks it up
- Test user invocation: run `/my-skill <args>`
- Test edge cases: partial matches, ambiguous inputs

### Step 8: Iterate

After real usage:
- If Claude misses activation → improve the `description` field with more trigger phrases
- If Claude goes off-script → tighten the instructions in SKILL.md
- If there's missing knowledge → add a `references/` file

---

## 13. Skills Inside Plugins

When distributing skills as part of a plugin, they live in the plugin's `skills/` directory:

```
my-plugin/
├── .claude-plugin/
│   └── plugin.json          # Plugin manifest
├── commands/
├── agents/
└── skills/
    ├── skill-one/
    │   └── SKILL.md
    └── skill-two/
        ├── SKILL.md
        └── references/
            └── docs.md
```

**plugin.json** automatically discovers `./skills/` (no extra configuration needed):

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "My plugin with skills"
}
```

### Packaging Skills for Distribution

```bash
# Initialize from template
scripts/init_skill.py my-skill --path ./skills

# Package into distributable zip
scripts/package_skill.py ./skills/my-skill
```

The packaging script validates:
- YAML frontmatter format and required fields
- Naming conventions
- Description completeness
- File organization

Then creates `my-skill.zip` for distribution.

---

## 14. Best Practices

### Description Quality

The `description` field is the skill's "activation trigger". Write it to match how users actually speak:

```yaml
# Include multiple phrasings
description: This skill should be used when the user asks to "write tests", "add unit tests", "generate test cases", "cover this with tests", or needs help improving test coverage.
```

### Keep SKILL.md Lean

- Core workflow and key instructions: in `SKILL.md`
- Detailed schemas, API docs, long references: in `references/`
- Reusable code: in `scripts/`
- Templates and boilerplate: in `assets/`

### Single Responsibility

Each skill should do one thing well. Avoid building a mega-skill that handles 10 different domains — split it into focused skills with clear descriptions.

### Avoid Trigger Overlap

If two skills have similar descriptions, they may both activate unpredictably. Clearly differentiate when each should apply.

### Use `disable-model-invocation` for Side Effects

Any skill that writes files, makes network calls, runs deploys, sends messages, or has irreversible effects should use:
```yaml
disable-model-invocation: true
```

### Reference Files with Relative Links

In SKILL.md, reference bundled files with relative markdown links:
```markdown
See [references/schema.md](references/schema.md) for table definitions.
Run `bash scripts/validate.sh` after generating.
```

### Document the `$ARGUMENTS` Contract

Be explicit about what arguments are expected:
```markdown
## Arguments
$ARGUMENTS should be in the format: `<component-name> [--typescript] [--with-tests]`

Example: `/new-component UserCard --typescript --with-tests`
```

### Version Your Skills

Use `version` in frontmatter to track changes, especially when skills are distributed:
```yaml
version: 1.2.0
```

---

## 15. Quick Reference Card

### Frontmatter Fields

| Field | Required | Purpose |
|-------|:--------:|---------|
| `name` | ✓ | Identifier, used for `/name` invocation |
| `description` | ✓ | Trigger conditions — when Claude auto-activates |
| `version` | — | Semantic version for tracking |
| `license` | — | License info |
| `disable-model-invocation` | — | `true` = user-only invocation |
| `user-invocable` | — | `false` = Claude-only (background knowledge) |
| `allowed-tools` | — | Restrict available tools |
| `context` | — | `fork` = runs in isolated subagent |
| `agent` | — | Agent type when `context: fork` |

### Directory Structure

| Directory | What Goes Here | Loaded How |
|-----------|---------------|-----------|
| `SKILL.md` | Core instructions | Always (when triggered) |
| `references/` | Docs, schemas, guides | On demand by Claude |
| `scripts/` | Executable code | On demand, can run without reading |
| `assets/` | Templates, boilerplate | Not read; used in output |
| `examples/` | Code samples to match | On demand by Claude |

### Invocation Modes

| Want | Use |
|------|-----|
| Both user and Claude can invoke | Default (no special settings) |
| Only user can invoke (has side effects) | `disable-model-invocation: true` |
| Only Claude invokes silently | `user-invocable: false` |
| Runs in isolated context | `context: fork` |

### Dynamic Features

| Feature | Syntax | Example |
|---------|--------|---------|
| User arguments | `$ARGUMENTS` | `/deploy staging` → `$ARGUMENTS` = `staging` |
| Live shell output | `!`command`` | `!`git status`` → injects current status |

### File Locations

| Location | Scope |
|----------|-------|
| `~/.claude/skills/<name>/SKILL.md` | Global (all projects) |
| `.claude/skills/<name>/SKILL.md` | Project-local only |
| `<plugin>/skills/<name>/SKILL.md` | Plugin-distributed |

---

*This guide reflects Claude Code's skill system as of 2026. The skill system is part of the broader Claude Code plugin ecosystem alongside commands, agents, hooks, and MCP server integrations.*
