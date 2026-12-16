# TokenWise – AI API Cost Intelligence Platform

TokenWise is an AI API cost intelligence platform designed to help companies understand, analyze, and optimize their Large Language Model (LLM) API spending.

The goal is to help teams identify cost-saving opportunities through model selection, prompt caching, batch processing, intelligent routing, and committed capacity pricing.

## Problem Statement

Companies increasingly rely on LLM APIs for applications such as chatbots, summarization, classification, code generation, and retrieval-augmented generation.

However, choosing models and managing API costs can be challenging. Teams may spend more than necessary by using expensive models for tasks that could be handled by cheaper alternatives.

TokenWise aims to make these costs visible and provide practical optimization recommendations.

## Current Features

- Modern landing page introducing the platform.
- Workload Analyzer for entering existing LLM workloads.
- Multiple workload support.
- Provider selection:
  - OpenAI
  - Anthropic
  - Google
  - Mistral
  - DeepSeek
  - Groq
- Dynamic model selection based on the chosen provider.
- Workload input fields for:
  - Monthly requests
  - Average input tokens
  - Average output tokens
  - Task type
  - Quality requirements
  - Repeated prompt prefix percentage
  - Batch-eligible request percentage
- Basic form validation.
- Browser LocalStorage persistence to retain workload information after refreshing.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| LocalStorage | Client-side workload persistence |
| Git and GitHub | Version control |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/shradha-2022/llm-cost-optimizer.git
```

### Navigate to the project

```bash
cd llm-cost-optimizer
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Run lint checks

```bash
npm run lint
```

## Project Structure

```text
llm-cost-optimizer/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── workload-form.tsx
│
├── public/
│
├── package.json
├── tsconfig.json
└── README.md
```

## Planned Features

- Plain-English workload intake using an LLM.
- Structured JSON extraction and schema validation.
- Deterministic LLM API cost calculation engine.
- Model downgrade recommendations.
- Prompt caching and batch processing savings.
- Intelligent model routing.
- Meterline committed capacity pricing comparison.
- Monthly and annual savings dashboard.
- Interactive cost breakdown and visualizations.
- Lead capture and database integration.
- Shareable public optimization reports.

## Project Status

The initial frontend and workload input functionality have been implemented.

Development is ongoing. Cost calculations, AI-powered intake, optimization recommendations, and reporting capabilities are planned for subsequent development stages.

## Repository

GitHub: https://github.com/shradha-2022/llm-cost-optimizer