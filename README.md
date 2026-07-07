# InterviewHub 🚀

The modern interview preparation platform for software engineers. Practice coding, run mock system design interviews, polish your resume, and get AI-assisted feedback all in one place.

## Table of Contents
- [Architecture](#architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Environment Setup](#environment-setup)
- [Local Development](#local-development)
- [Deployment Guide](#deployment-guide)
- [Contributing](#contributing)
- [Future Roadmap](#future-roadmap)

## Architecture

InterviewHub follows a strict multi-layered architecture separating concerns between the client interface, API endpoints, business logic, and database operations.

```mermaid
graph TD
    Client[Next.js App Router] --> Routes[Express Router]
    Routes --> Controllers[Controllers]
    Controllers --> Services[Business Services]
    Services --> Repositories[Repositories]
    Repositories --> MongoDB[(MongoDB Atlas)]
    Services -.-> Cloudinary[Cloudinary]
    Services -.-> AI[AI Provider]
```

## Features

- **Authentication**: JWT-based auth with HTTP-only cookies, password recovery, and email verification.
- **Question Bank**: DSA, System Design, and Behavioral questions filtered by Company, Topic, and Difficulty.
- **Progress Tracking**: Track solved questions, bookmarks, and personal notes.
- **Mock Interviews**: Schedule and record feedback for mock interviews.
- **Resume Manager**: Upload and version-control resumes targeted for different companies.
- **AI Assistant**: Get instant feedback on resumes and mock interviews.

## Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & shadcn/ui
- **State Management**: TanStack Query
- **Forms**: React Hook Form & Zod

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB Atlas with Mongoose
- **Storage**: Cloudinary (Multer integration)
- **Testing**: Jest & Supertest

## Environment Setup

Create `.env` files in both the `client` and `server` directories.

### Server `.env`
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/interviewhub

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass
```

### Client `.env.local`
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

## Local Development

Start by installing dependencies in both the root, client, and server directories.

```bash
# In the root directory (optional workspaces root)
cd server
npm install
npm run dev

# In a separate terminal
cd client
npm install
npm run dev
```

Run tests on the backend:
```bash
cd server
npm test
```

## Deployment Guide

The platform is configured to be deployed on Vercel (Frontend) and Render (Backend).

### Vercel (Frontend)
1. Connect your GitHub repository to Vercel.
2. Select the `client` directory as the Root Directory.
3. Add `NEXT_PUBLIC_API_URL` to the Environment Variables.
4. Deploy.

### Render (Backend)
1. Create a new Web Service and connect the repository.
2. Set the Root Directory to `server`.
3. Build Command: `npm install && npm run build`
4. Start Command: `npm run start`
5. Add all Server Environment variables.
6. Deploy.

## Contributing

We welcome contributions! Please follow the strict architectural layers:
- Never put business logic in a `Controller`.
- Never put database queries in a `Service`.
- Always use `Repositories` for data access.

## Future Roadmap (v2)

- [ ] **Peer-to-Peer Mock Interviews**: WebRTC integration for live coding pairs.
- [ ] **Leaderboards**: Global ranking based on solved difficulty scores.
- [ ] **IDE Integration**: Built-in Monaco editor with Code Execution engine (Docker/Piston).
