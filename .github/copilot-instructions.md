# ByteBites — AI coding agent instructions

Purpose: help an AI editing agent become productive quickly in this small ByteBites repo by documenting the data model, examples, workflows, and file-level conventions the project uses.

Keep edits focused and minimal. This repo is a small design/activity workspace (no heavy build system). When making changes, prefer in-place edits and preserve existing mermaid/class names.

Key files to read first
- `bytebites_spec.md` — functional requirements and candidate classes (Customer, OrderItem, Transaction, Category).
- `bytebites_diagram.js` — canonical mermaid class diagram (string export). Use this as the authoritative shape of the domain model.
- `draft_from_copilot.md` — earlier diagram drafts; useful for naming and relation examples.
- `claude.md` — agent metadata (name/tools) and shows this repository is intended for read/edit agent workflows.

Big-picture architecture (what to know)
- Domain is a small backend model for purchases: Customer -> Transaction -> OrderItem; OrderItem -> Category. The model lives only in documentation/diagrams here (no backend code present).
- The repository is primarily design/spec artifacts (Markdown + a mermaid diagram JS string). There is no package.json or test harness. Treat the repo as a design artifact rather than a runnable app unless you add new tooling explicitly.

Project-specific conventions & patterns
- Mermeid class diagram is stored as a template string and exported from `bytebites_diagram.js`. Keep the mermaid syntax and class/member names stable (examples: `verifyUser()`, `computeTotal()`, `filterByCategory(...)`).
- Use the spec in `bytebites_spec.md` as the single source of truth for required properties and behavior when scaffolding code (don't invent extra fields without checking the spec).
- Example naming conventions: `OrderItem`, `Transaction`, `Category`, `Customer` — preserve capitalization and method names when generating code or tests.

Developer workflows (explicit, actionable)
- Previewing the diagram: copy the `diagram` string from `bytebites_diagram.js` into the Mermaid Live Editor (https://mermaid.live) to render quickly.
- If adding a small render step locally, one simple approach is:

  1. Save the mermaid string to `diagram.mmd`.
  2. Use the mermaid CLI (if you add it) to export an SVG: `npx @mermaid-js/mermaid-cli -i diagram.mmd -o diagram.svg`.

What to change and what to avoid
- Safe: small edits to diagrams/spec to clarify field types, add example values, or add minimal scaffolding code that implements the spec.
- Avoid: introducing large frameworks, adding test harnesses or package managers without the user's sign-off. If you add toolchain files (package.json, tests), include a README explaining the added workflow.

Agent behavior guidance (how to author patches)
- Prefer small, focused edits and include a one-line rationale in the commit/PR body.
- When changing the diagram, update both `bytebites_diagram.js` and any Markdown drafts (e.g., `draft_from_copilot.md`) so artifacts remain consistent.
- When scaffolding code from the spec, generate a minimal module per class (e.g., `models/customer.js`) with a short unit test and a README describing how to run the test.

Examples extracted from repo (use exact names)
- Methods: `Customer.verifyUser()`, `Transaction.computeTotal()`, `Category.filterByCategory(name: String)`.
- Fields: `OrderItem.price`, `OrderItem.popularityRating`, `Transaction.items` (list of `OrderItem`).

If something is unclear
- Ask a short, targeted question referencing a file and line (e.g., "In `bytebites_spec.md` you list `popularityRating` — intended range 0–5 or 0–100?").

Finish: after making edits, return a short summary pointing to files changed and the minimal verification you performed (diagram render, unit test pass, or doc updated).

— End of instructions —
