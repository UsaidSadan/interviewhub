# Future Roadmap (v2)

While InterviewHub is currently feature-complete and production-ready for an initial launch, here are the highest ROI engineering improvements identified during the audit for version 2.0:

1. **Redis Caching:** Introduce a Redis layer for `Question` listings and `Company` details. These change infrequently but are queried constantly.
2. **WebSockets/Real-time:** Convert SSE in the AI module to full WebSockets (Socket.io) to support peer-to-peer live mock interviews and collaborative coding.
3. **Code Execution Engine:** Integrate a Piston or Judge0 backend service to allow users to execute code directly inside the browser.
4. **Enhanced Analytics:** Add an ELK stack or DataDog for deeper backend monitoring and application logging beyond `morgan`.
5. **E2E Testing:** Implement Cypress or Playwright tests targeting the critical user flow: Signup -> Solve Question -> View Dashboard.
