# System Architecture - Apex Control Center

This document outlines the technical architecture, package boundary layouts, and internal message routing pathways within **Apex Control Center**.

## System Overview

```mermaid
graph TD
    subgraph Client Application [Client Package - React 19]
        A[React Router] --> B[Dashboard Views]
        B --> C[React Query Hooks]
        C --> D[Axios Client]
    end

    subgraph Shared Definitions [Shared Package - TypeScript]
        E[Typescript Interfaces]
    end

    subgraph Backend Server [Server Package - Express]
        F[Express App] --> G[API Router]
        G --> H[Controllers]
        H --> I[Services Layer]
        I --> J[System Telemetry Engine]
        I --> K[Docker Manager Simulation]
        I --> L[Service Checker]
    end

    D -- REST HTTP Requests --> F
    E -. Shared dependency .-> Client Application
    E -. Shared dependency .-> Backend Server
```

---

## Workspace Directory Breakdown

The codebase is engineered as a standard monorepo using npm workspaces:

1. **`shared/`**:
   - Compiles down to declaration structures.
   - Provides runtime type safety ensuring changes in backend interfaces automatically propagate compile-time errors in the frontend.

2. **`server/`**:
   - Structured as a lightweight Node.js Express server.
   - Leverages services to query host details, separating parsing controllers from data providers.

3. **`client/`**:
   - Hot module reloading (HMR) powered by Vite.
   - Decouples component styling through HSL utility classes and custom shadcn UI styled controls under `src/components/ui`.

---

## API Routes & Payload Contracts

The Express application exposes these JSON API routes namespace under `/api`:

### 1. Services Check (`GET /api/services`)

Returns the list of port mapping status variables and external link routes for smart home applications.

- **Controller**: `getServices` in `services.controller.ts`
- **Response Format**: `ApiResponse<ServiceInfo[]>`

### 2. Live System Diagnostics (`GET /api/system`)

Queries current CPU cores temperature, RAM used metrics, disk volume availability, and host environment values.

- **Controller**: `getSystemInfo` in `system.controller.ts`
- **Response Format**: `ApiResponse<SystemInfo>`

### 3. Docker Telemetries (`GET /api/docker`)

Queries docker containers database schema profiles.

- **Controller**: `getContainers` in `docker.controller.ts`
- **Response Format**: `ApiResponse<DockerContainer[]>`

### 4. Container Actions (`POST /api/docker/:id/action`)

Dispatches container commands (`start`, `stop`, `restart`) updating the status field in memory.

- **Controller**: `updateContainer` in `docker.controller.ts`
- **Request Payload**: `{ "action": "start" | "stop" | "restart" }`
- **Response Format**: `ApiResponse<DockerContainer>`

### 5. API Heartbeat (`GET /api/health`)

Returns backend operational check, start time offsets, and node version status.

- **Controller**: `getHealth` in `health.controller.ts`
- **Response Format**: `ApiResponse<HealthResponse>`
