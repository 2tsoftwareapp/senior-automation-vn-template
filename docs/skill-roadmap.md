# Skill Roadmap & Tool Mapping

## Priority Skills (ROI order for VN market)

1. API Testing (Playwright API / REST Assured / Karate)
2. SQL verification (JOIN, data comparison)
3. One solid language (TypeScript or Java)
4. Maintainable POM
5. Independent test data
6. Fast debugging (Trace + Network + DB)
7. Risk & ROI thinking
8. Git + AI-assisted (with verification)

## Tool Mapping

| Layer       | Product/SaaS          | Banking/Enterprise     |
|-------------|-----------------------|------------------------|
| UI          | Playwright            | Selenium + TestNG      |
| API         | Playwright API        | REST Assured / Karate  |
| SQL         | PostgreSQL / MySQL    | Oracle / SQL Server    |
| Report      | Allure / HTML         | Allure                 |
| Language    | TypeScript            | Java                   |

## Architecture Rules

- Locators only in Page classes
- No hard sleep()
- Data creation via API helpers
- Config in .env / config files
- Tests stay clean and readable
