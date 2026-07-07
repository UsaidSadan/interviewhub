# Security Audit Report

## 1. Attack Vector Mitigation
- **XSS (Cross-Site Scripting):** 
  - Mitigated on the client by React's built-in escaping.
  - Markdown rendered via `react-markdown` which inherently sanitizes script tags.
- **CSRF (Cross-Site Request Forgery):**
  - Cookie configured as `httpOnly`, `secure` (in production), and `sameSite='strict'`.
- **NoSQL Injection:**
  - Prevented by Mongoose strict typing and explicit query casting (e.g., `String`, `ObjectId`).

## 2. Infrastructure Security
- **Rate Limiting:** Implemented `express-rate-limit` globally on `/api` (1000 req/15min) to prevent brute force and DDoS.
- **Security Headers:** `helmet` deployed to enforce HSTS, prevent clickjacking (X-Frame-Options), and manage Content Security Policy.
- **CORS:** Strict origin enforcement tied to `env.CLIENT_URL`.

## 3. Data Protection
- **Passwords:** Hashed via `bcrypt` with salt rounds.
- **JWT:** Access tokens are short-lived (15m), refresh tokens stored securely in HTTP-only cookies.
- **User Enumeration:** Forgot Password endpoint returns a generic success message regardless of email existence.
