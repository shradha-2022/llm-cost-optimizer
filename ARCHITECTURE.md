# TokenWise – System Architecture

## 1. Overview

TokenWise is a web-based LLM API cost intelligence platform.

It is designed to help organizations analyze their existing LLM workloads, estimate current API spending, and identify opportunities to reduce costs without unnecessarily compromising output quality.

The application is being developed using Next.js, React, TypeScript, and Tailwind CSS.

The architecture will evolve as backend services, AI-powered workload intake, cost calculations, and report generation are implemented.

## 2. Current Architecture

The current implementation consists of a Next.js application with a client-side workload input interface.

```text
User
  |
  v
Next.js Application
  |
  v
Landing Page (app/page.tsx)
  |
  v
Workload Analyzer (components/workload-form.tsx)
  |
  +---- Provider Selection
  |
  +---- Model Selection
  |
  +---- Workload Configuration
  |
  +---- Form Validation
  |
  v
Browser LocalStorage
```

### Current Components

**1. Landing Page**

Location: `app/page.tsx`

Responsibilities:
- Introduces the TokenWise platform.
- Explains its purpose and features.
- Provides navigation to the workload analyzer.

**2. Workload Analyzer**

Location: `components/workload-form.tsx`

Responsibilities:
- Collects LLM workload information.
- Supports multiple workloads.
- Provides provider-dependent model selection.
- Collects request volume and token usage.
- Captures task type and quality requirements.
- Collects repeated-prefix and batch-eligibility percentages.
- Performs basic input validation.
- Restores and saves workload data using browser LocalStorage.

**3. Styling**

Location: `app/globals.css`

Responsibilities:
- Defines global styling.
- Provides reusable form styling.
- Supports the platform's visual design.

## 3. Planned Architecture

The following architecture represents the intended system design. These components have not all been implemented yet.

```text
                   User
                     |
                     v
              Next.js Frontend
                     |
          +----------+----------+
          |                     |
          v                     v
    Manual Workload       Plain-English
        Input                Intake
          |                     |
          |                     v
          |                Backend API
          |                     |
          |                     v
          |                 LLM Provider
          |                     |
          |                     v
          |              Structured JSON
          |                     |
          +----------+----------+
                     |
                     v
              Schema Validation
                     |
                     v
              Workload Data
                     |
                     v
              Cost Engine
                     |
          +----------+----------+
          |          |          |
          v          v          v
        Model     Prompt      Batch
       Downgrade  Caching   Processing
          |          |          |
          +----------+----------+
                     |
                     v
              Intelligent Routing
                     |
                     v
             Savings Calculation
                     |
                     v
               Results Dashboard
                     |
          +----------+----------+
          |                     |
          v                     v
      Lead Capture         Public Reports
          |
          v
       Database
```

## 4. Planned Backend Responsibilities

The backend will handle operations that should not be performed directly in the browser.

These include:

- Calling LLM APIs for plain-English workload extraction.
- Validating structured responses.
- Running deterministic cost calculations.
- Managing API credentials securely.
- Enforcing API usage limits.
- Saving lead information.
- Generating shareable reports.

LLM API calls will be performed server-side to avoid exposing API keys to visitors.

## 5. Cost Optimization Engine

The cost engine will use deterministic calculations based on documented model pricing.

It will evaluate:

1. Current workload cost.
2. Cheaper model alternatives.
3. Prompt caching opportunities.
4. Batch processing savings.
5. Intelligent routing opportunities.
6. Meterline committed capacity pricing.

Each optimization will be calculated transparently to avoid double-counting savings.

## 6. Data Storage

**Current implementation:**
- Browser LocalStorage stores workload configurations.

**Planned implementation:**
- A database will store lead information and generated reports.
- Public reports will exclude private company and email information.
- Workload input will remain editable before cost calculations.

## 7. Security Considerations

Planned security measures include:

- Server-side API key management.
- Input validation.
- API rate limiting.
- Daily LLM API spending limits.
- Protection against excessive or malformed requests.
- Removal of personal information from public reports.

## 8. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| UI | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Current storage | Browser LocalStorage |
| Backend | Next.js server-side APIs (planned) |
| Database | To be selected |
| LLM integration | Server-side API integration (planned) |
| Deployment | To be selected |

## 9. Development Approach

TokenWise is being developed incrementally.

The initial focus is building a functional workload input interface. Subsequent stages will introduce AI-powered intake, cost optimization, reporting, persistence through a backend database, and deployment.

The architecture document will be updated as implementation decisions are finalized.