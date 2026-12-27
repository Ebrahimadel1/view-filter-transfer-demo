# Filter Transfer Lab

A privacy-safe software engineering portfolio demonstration inspired by my work on translating view filters across data platforms. This implementation was created separately from the private operational extension and does not contain its source code, host permissions, internal endpoints or customer data.

## Problem

Migrating a view between data platforms often requires manually mapping fields and converting filter operators. This lab models that transformation using synthetic JSON inputs and an explicit mapping.

## Run locally

No dependencies or credentials are required. Use a recent browser and Python 3.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in your browser. Edit the source conditions and field mapping, then select **Translate filter**.

## Architecture

```mermaid
flowchart LR
    A[Source filter JSON] --> C[Validation and mapping]
    B[Field mapping] --> C
    C --> D[Normalized target JSON]
    C --> E[Validation errors]
```

- `index.html`: responsive, offline demonstration interface.
- `app.mjs`: JSON parsing, input limits and safe text rendering.
- `filter-engine.mjs`: pure transformation logic with allowlisted operators.
- `filter-engine.test.mjs`: unit tests for conversion and invalid inputs.

The normalized output is illustrative: it is not an exact Airtable or Baserow API payload and does not access, authenticate to, or modify either platform.

## Test

With Node.js 20 or newer:

```bash
node --test filter-engine.test.mjs
```

## Privacy and security

- Synthetic sample fields and values only.
- No external network requests, account access, credentials, dependencies or analytics.
- No browser extension permissions; input is processed locally.
- Explicit field mapping, allowlisted operators, size/type validation and text-only output.
- Local environment files and private artifacts are excluded by `.gitignore`.

## Status

Independent portfolio prototype. The original production workflow remains private. Review this repository before changing its visibility.
