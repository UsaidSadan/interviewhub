# Architecture Deep Dive (Interview Script)

**Prompt:** "Walk me through the architecture of a recent project you built from scratch."

## 1. High-Level Overview
"For my most recent project, InterviewHub, I built a full-stack SaaS platform designed to help software engineers prep for interviews. I went with a decoupled architecture: a Next.js App Router frontend for SEO and static rendering benefits, paired with a dedicated Express.js backend running on Node. The database is MongoDB Atlas, and I integrated Cloudinary for object storage."

## 2. The Backend Layered Architecture
"On the backend, I heavily enforced a clean, layered architecture to ensure separation of concerns. 
- **Routes:** I kept the routing layer extremely thin. It only defines HTTP methods and middleware.
- **Controllers:** The controllers handle req/res parsing, DTO mapping, and use a centralized asyncWrapper to catch all errors and pass them to a global error handler. They contain zero business logic.
- **Services:** This is the core. All business logic—like calculating user progress, hashing passwords, or orchestrating the AI provider—lives here.
- **Repositories:** Services never touch Mongoose directly. They call Repository classes, which encapsulate all database queries. This made it trivial to optimize things like N+1 queries using `.populate()` without touching the business logic."

## 3. Frontend Architecture
"For the frontend, I used Next.js 15 with the App Router. 
- State management for server-state is handled entirely by TanStack React Query. I configured a global `staleTime` of 5 minutes to aggressively cache data like the question bank or the user's dashboard stats, drastically reducing unnecessary API calls.
- For UI, I used Tailwind CSS combined with shadcn/ui. This allowed me to build accessible, headless components quickly while maintaining complete design control.
- To optimize performance, I used `next/dynamic` to lazy-load heavy dependencies like the Markdown renderer used in the Notes and AI Assistant modules, which dropped the initial JS bundle size significantly."

## 4. Key Engineering Decisions
- **AI Integration Strategy:** "Instead of tightly coupling my backend to OpenAI's SDK, I built an `IAIProvider` interface. I then created a concrete `BaseAIProvider` and a `MockProvider`. This dependency inversion means swapping from a Mock to Gemini or OpenAI takes one line of code in the Factory."
- **Security:** "I didn't use `localStorage` for JWTs. I configured the auth service to attach HTTP-only, secure, same-site strict cookies. I also added global rate limiting (`express-rate-limit`) to prevent brute-force attacks on the auth endpoints."
- **Logging & Monitoring:** "I replaced standard console logs with Winston for structured JSON logging. This means if I deploy to AWS or Render, logs are easily ingestible by Datadog or ELK."
