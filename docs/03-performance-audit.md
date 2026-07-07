# Performance Audit Report

## 1. Frontend Optimizations
- **Bundle Size:** Implemented `next/dynamic` for heavy components like `react-markdown` to lazy load them only when required on the Assistant and Notes views.
- **React Query Cache:** Set global `staleTime` to 5 minutes to prevent redundant API calls when navigating between Dashboard, Profile, and Interview views.
- **Suspense Boundaries:** Added to dynamic pages (e.g., `/questions` using `useSearchParams`) to prevent entire-page CSR bailouts and allow for static generation where possible.

## 2. Backend Optimizations
- **N+1 Queries:** Repositories correctly use `populate()` during the initial query instead of subsequent iterative fetches.
- **Pagination:** Implemented cursor/offset pagination on `QuestionRepository` and `NoteRepository` to handle large datasets.

## 3. Database Indexes
Added compound indexes to optimize specific query patterns:
- `Progress`: `{ user: 1, question: 1 }`, `{ user: 1, solved: 1 }`, `{ user: 1, bookmarked: 1 }`
- `Question`: `{ company: 1, difficulty: 1 }`, `{ topic: 1 }`, `{ title: "text", topic: "text", tags: "text" }`
