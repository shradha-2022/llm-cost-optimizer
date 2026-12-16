# TokenWise – Development Build Log

## Day 1 — 2026-12-16

**Hours worked:** [3hrs]

**Shipped today:**
- Set up the Next.js application using TypeScript and Tailwind CSS.
- Created the TokenWise landing page.
- Built the Workload Analyzer interface.
- Implemented multiple workload entries.
- Added provider-dependent model selection.
- Added workload input validation.
- Implemented LocalStorage persistence and verified values survive browser refreshes.
- Created a public GitHub repository.
- Pushed the first meaningful application commit.
- Added project README and architecture documentation.

**Learned:**
- How to structure a Next.js application using the App Router.
- How React state manages multiple workload entries.
- How to implement dynamic dropdowns based on provider selection.
- How to persist and restore form data using LocalStorage.
- How to use Git commits and GitHub for version control.
- How React lint rules help identify potential implementation issues.

**Stuck on:**
- Initially encountered a React lint error involving state updates inside an effect.
- Fixed the issue while preserving LocalStorage persistence.
- Encountered unused-variable warnings in generated tooling files.

**Tomorrow:**
- Design and implement plain-English workload intake.
- Integrate a server-side LLM API.
- Extract structured workload information.
- Validate LLM-generated JSON.
- Allow users to review and edit inferred values.
- Implement a manual fallback if AI extraction fails.