# Brigade CampusOS

Brigade CampusOS (formerly CampusPilot AI) is an autonomous AI agent that helps college students manage academics, projects, internships, hackathons, certifications, placements, and career growth from one dashboard.

## Tech Stack
- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Shadcn UI
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Database**: PostgreSQL
- **Caching & Memory**: Redis
- **AI**: OpenAI API, LangChain
- **DevOps**: Docker, GitHub Actions

## Prerequisites
- Node.js (v18+)
- Docker & Docker Compose
- PostgreSQL (if running locally without Docker)
- Redis (if running locally without Docker)
- OpenAI API Key

## Getting Started

1. **Clone the repository**
2. **Start Infrastructure (DB & Redis)**
   ```bash
   docker-compose up -d
   ```
3. **Setup Backend**
   ```bash
   cd backend
   npm install
   npx prisma migrate dev
   npm run dev
   ```
4. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Architecture
See the [Architecture Diagram](./docs/architecture.md) for a detailed overview of the system components and flow.
