# CampusPilot AI Architecture

```mermaid
graph TD
    Client[Next.js Client Application] --> |REST / GraphQL| API[Express API Gateway]
    
    subgraph Frontend [Next.js App Router]
        Dashboard[Student Dashboard]
        AuthUI[Authentication UI]
        PlannerUI[Smart Planner]
        AgentUI[Agent Interfaces]
        AnalyticsUI[Analytics & Reports]
    end
    
    subgraph Backend [Node.js / Express]
        AuthService[Auth Service]
        PlannerService[Planner Service]
        ProfileService[Profile Service]
        
        subgraph AI Core [AI Engine]
            Router[Agent Router]
            AcademicAgent[Academic Agent]
            InternshipAgent[Internship Agent]
            HackathonAgent[Hackathon Agent]
            MemoryManager[Memory Manager]
        end
    end
    
    subgraph Data Layer
        DB[(PostgreSQL + Prisma)]
        Cache[(Redis Cache & Session)]
        VectorDB[(Vector Store)]
    end
    
    subgraph External Services
        OpenAI[OpenAI API]
        OAuth[Google OAuth]
    end

    Client --> Frontend
    Frontend --> AuthUI
    Frontend --> Dashboard
    
    API --> AuthService
    API --> PlannerService
    API --> AI Core
    
    Router --> AcademicAgent
    Router --> InternshipAgent
    Router --> HackathonAgent
    
    MemoryManager --> Cache
    MemoryManager --> DB
    
    AI Core --> OpenAI
    AuthService --> OAuth
    
    AuthService --> DB
    PlannerService --> DB
    ProfileService --> DB
```
