# Common Interview Questions & Answers

**Q1: Why did you choose MongoDB over a SQL database like PostgreSQL for this project?**
**Answer:** "Given the highly relational nature of users, questions, notes, and progress, PostgreSQL would have been an excellent choice. However, I chose MongoDB for development velocity and schema flexibility, especially for features like the 'Progress' model which tracks unstructured data over time. To compensate for MongoDB's lack of joins, I strictly enforced referential integrity in my Repository layer and utilized Mongoose `.populate()` effectively to prevent N+1 query performance issues."

**Q2: How do you handle authentication in this app, and why didn't you just use NextAuth.js?**
**Answer:** "I built a custom JWT implementation using `bcrypt` and `jsonwebtoken`. I explicitly chose to build a dedicated Express backend rather than using Next.js API routes (and NextAuth) because I wanted to demonstrate my ability to build a standalone, scalable microservice architecture. The JWTs are stored in HTTP-only, secure cookies, entirely mitigating XSS attack vectors that plague `localStorage` implementations."

**Q3: How did you optimize the performance of the React frontend?**
**Answer:** "Three main ways: First, I used TanStack Query with an optimized `staleTime` to prevent redundant network waterfalls. Second, I used `next/dynamic` to lazy-load massive dependencies like `react-markdown` so they don't block the initial page render. Finally, I utilized React `Suspense` boundaries around components using dynamic hooks like `useSearchParams()` so Next.js could still statically generate the rest of the layout."

**Q4: Can you explain the AI Provider abstraction you mentioned?**
**Answer:** "Sure. I applied the Strategy pattern. I created an interface `IAIProvider` that defines methods like `chat()`. Then, I implemented a `MockProvider` that simply simulates a delay and returns dummy data. This was critical for development because it saved API costs and allowed me to work offline. In production, a `GeminiProvider` or `OpenAIProvider` implements that same interface. The controller just asks the Factory for a provider, completely unaware of the underlying implementation."
