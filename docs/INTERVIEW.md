# Interview preparation

1. Why fixtures? They compose test-scoped dependencies and avoid duplicated setup.
2. Why page objects? They encapsulate locators and interactions while assertions remain in tests.
3. Why API and UI layers? API tests isolate business contracts; UI tests validate user-visible behavior.
4. How do you prevent duplicate payments? A unique idempotency key identifies a request; replay returns the original result and changed payload returns conflict.
5. How do you parallelize? Independent test data and unique keys avoid collisions. Production requires durable transactional storage.
6. How do you debug failures? HTML reports, traces, screenshots and videos; retries are diagnostic.
7. How would you extend this? Add authentication, schema validation, database reconciliation, cross-browser projects and contract tests.
8. What is not production-ready? No authentication, durable persistence, real settlement, authorization or financial ledger.
9. Why role and label locators? They reflect user-facing semantics and reduce DOM coupling.
10. How do you manage environments? BASE_URL is injected at runtime; the local server starts automatically otherwise.
