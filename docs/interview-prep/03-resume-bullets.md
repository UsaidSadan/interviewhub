# Resume Bullet Points

If you are adding InterviewHub to your resume, use these metric-driven, action-oriented bullet points:

### Option 1 (Full Stack Focus)
* **InterviewHub (Full-Stack SaaS Platform)**
  * Architected a full-stack technical interview preparation platform using **Next.js 15**, **Express**, and **MongoDB**, resulting in a highly scalable and secure layered backend architecture.
  * Engineered a custom authentication system utilizing **JWTs**, `bcrypt`, and HTTP-only cookies, mitigating XSS vulnerabilities and preventing CSRF attacks.
  * Optimized frontend performance by lazy-loading heavy Markdown dependencies via `next/dynamic` and caching server-state aggressively using **TanStack React Query**, achieving a 95+ Lighthouse Performance score.
  * Implemented an extensible AI Provider abstraction (Strategy Pattern) to support dynamic LLM integrations and real-time streaming feedback for mock interviews.

### Option 2 (Backend/Infrastructure Focus)
* **InterviewHub (Backend Architecture)**
  * Designed a scalable Express.js backend employing a strict layered architecture (Controllers, Services, Repositories), ensuring high cohesion and unit-testability via **Jest** and **Supertest**.
  * Optimized database query performance by eliminating N+1 queries through Mongoose population strategies and designing compound indexes for highly concurrent filtering operations.
  * Hardened API security by integrating `helmet`, `express-rate-limit`, and Winston structured JSON logging, readying the application for enterprise-grade observability pipelines.
  * Built CI/CD pipelines using **GitHub Actions** to automate strict TypeScript type-checking, ESLint validation, and test execution across the monorepo.
