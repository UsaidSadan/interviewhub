# Folder Structure Review

The project conforms to an optimal, scalable structure suitable for large enterprise applications.

## Client (Next.js 15 App Router)
```
client/
├── app/                  # Next.js App Router endpoints (Pages, Layouts)
│   ├── (auth)/           # Route group for Login/Signup
│   └── (dashboard)/      # Protected route group for main app
├── components/           # Reusable UI (shadcn) & global providers
├── hooks/                # Custom React Query & utility hooks
├── lib/                  # Axios setup, constants, utils
├── services/             # API communication layer
└── types/                # Global TypeScript definitions
```

## Server (Express / TypeScript)
```
server/
├── src/
│   ├── config/           # Environment and DB config
│   ├── constants/        # HTTP statuses, messages
│   ├── controllers/      # Request/Response handlers
│   ├── interfaces/       # Types
│   ├── middleware/       # Auth, error handling, rate limiting
│   ├── models/           # Mongoose schemas
│   ├── repositories/     # Database access layer
│   ├── routes/           # API router definitions
│   ├── services/         # Business logic
│   ├── tests/            # Jest test suites
│   ├── utils/            # JWT, Error handlers
│   └── app.ts & server.ts # App bootstrap
```
*Verdict:* The structure strictly segregates logic, making scaling simple and regressions rare.
