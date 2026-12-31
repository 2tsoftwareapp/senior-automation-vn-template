# Senior Automation VN Template

Template & workflow for moving from **Manual Tester → Senior Automation** in the Vietnam market (2026).

Focus: practical skills that actually increase salary — API + SQL + clean POM + fast regression. Not full DevOps.

## Core Principle

> Keep the business knowledge from Manual QA. Add 4 core skills: API & SQL in practice, one solid programming language, maintainable POM framework, and shorter regression time.

## Architecture

```
framework/
├── pages/          # Page Object Model
├── api/            # API helpers (create/cleanup data)
├── utils/          # SQL, config, wait, report
├── tests/          # Test cases (clean, no locators)
├── data/           # Test data files
└── config/         # Environment config
```

## Quick Start

1. Clone this repo
2. `npm install` (for Playwright TS version)
3. Copy `.env.example` → `.env`
4. `npx playwright test`

## 90-Day Workflow

- **Day 1–30**: Master API (Postman/Bruno + Playwright API) + SQL JOIN + Git
- **Day 31–60**: Automate 10–15 core flows with POM + independent data
- **Day 61–90**: Parallel run <30 min, measure time saved, polish repo for CV

## Files in this repo

- `playwright/` — Playwright TypeScript templates
- `docs/` — Workflow, checklist, skill roadmap
- `examples/` — Sample test combining API + UI + SQL

## Next steps

- Add Java + Selenium + REST Assured version
- Allure report setup
- More real-world examples
