# Apex Control Center

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.1.6-646CFF.svg?style=flat&logo=vite)](https://vitejs.dev/)
[![React 19](https://img.shields.io/badge/React-19.0.0-61DAFB.svg?style=flat&logo=react)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4.19.2-000000.svg?style=flat&logo=express)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC.svg?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![CI Status](https://github.com/apex-control-center/apex-control-center/workflows/Continuous%20Integration/badge.svg)](https://github.com)

A modern, high-performance web dashboard built to monitor and manage **Apex**, an Ubuntu-based Smart Home server. Designed using a modular monorepo workspace architecture for maximum scalability, maintainability, and visual excellence.

---

## Project Overview

Apex Control Center serves as the administrator's dashboard for the smart home network, coordinating service health checks, Docker lifecycle commands, system telemetry charts, security shell portals, and logs aggregation.

### Key Features

- **Central Diagnostic Console**: Real-time graphs tracking CPU, RAM, and Disk spaces utilizing zero-dependency SVG sparklines.
- **System Services Hub**: Quick-launch and connection configuration for core services (Home Assistant, Grafana, Portainer, InfluxDB, Node-RED).
- **Docker Manager**: Interactive list of containers enabling start, stop, and restart operations.
- **Mock SSH Terminal Emulator**: Full terminal emulation sandbox ready for secure `xterm.js` socket binding.
- **Unified Log Viewer**: Streams live aggregated logs filtered by host or container service.
- **Premium UI Design**: Dark-mode first visual system taking style cues from Apple, Vercel, and Linear, utilizing glassmorphism textures and fully responsive layout structures.

---

## Tech Stack

### Frontend

- **React 19** - Component rendering and DOM tree synchronization.
- **Vite** - High-speed bundler and dev server.
- **Tailwind CSS** - Utility styling with HSL design tokens.
- **React Router (v6)** - Client routing and view management.
- **Axios** - Async HTTP requests.
- **Lucide React** - SVG icon library.
- **TanStack Query (React Query v5)** - Client cache, queries invalidation, and request lifecycle management.

### Backend

- **Node.js** - Server engine.
- **Express.js** - Rest API backend.
- **TSX** - TS compilation engine for TypeScript Node execution.

### Monorepo Shared

- **TypeScript** - Strict typings shared directly between frontend and backend via `@apex/shared`.

---

## Repository Structure

```text
apex-control-center/
├── .github/                     # GitHub templates and actions
│   ├── ISSUE_TEMPLATE/          # Bug & Feature templates
│   └── workflows/
│       └── ci.yml               # Linting, formatting, & build checks
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/          # Reusable UI & Layout folders
│   │   ├── features/            # Feature domains (Dashboard, Services, Docker, SSH, Logs)
│   │   ├── lib/                 # Axios & React Query hook configurations
│   │   ├── main.tsx
│   │   └── index.css            # Tailwind directives and HSL custom variables
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
├── server/                      # Express backend
│   ├── src/
│   │   ├── controllers/         # HTTP request orchestration
│   │   ├── routes/              # Express routing directories
│   │   ├── services/            # Simulated telemetry logic
│   │   ├── middleware/          # Exception catches & request loggers
│   │   ├── config/              # Environment config loadings
│   │   └── app.ts
│   └── package.json
├── shared/                      # Typescript models shared across packages
│   ├── src/
│   │   └── types.ts             # Shared API & telemetry definitions
│   └── package.json
├── tsconfig.json                # Shared root tsconfig
├── package.json                 # Workspaces root package.json
├── CONTRIBUTING.md              # Branch rules & Conventional Commits specifications
├── LICENSE                      # Project license terms
└── README.md
```

---

## Installation & Setup

### Prerequisites

- **Node.js** v20 or higher
- **NPM** v10 or higher

### Step-by-Step Installation

1. **Clone the Repository**

   ```bash
   git clone https://github.com/your-username/apex-control-center.git
   cd apex-control-center
   ```

2. **Install Workspace Dependencies**
   NPM workspaces automatically resolve, install, and link dependencies across all modules (`client`, `server`, `shared`) in a single step:

   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory (optional, defaults are integrated):
   ```env
   PORT=3001
   CORS_ORIGIN=http://localhost:5173
   NODE_ENV=development
   ```

---

## Development Workflow

### Launching the Dashboard Locally

Run both client Vite bundler and backend Express servers concurrently:

```bash
npm run dev
```

- Frontend starts at: `http://localhost:5173`
- Backend API starts at: `http://localhost:3001`

### Running Checks & Compilation

```bash
# Verify formatting across all directories
npm run format

# Run linter checks
npm run lint

# Compile and build the entire workspace (shared, server, client) in order
npm run build
```

---

## Branching & Commits Model

We use the structured git rules defined in [CONTRIBUTING.md](CONTRIBUTING.md):

- **Development Branch**: `develop`
- **Features Branch pattern**: `feature/dashboard-ui`, `feature/docker-api`, etc.
- **Bugfixes Branch pattern**: `fix/navbar`, `fix/sidebar`
- **Commit Messages convention**: Conventional Commits prefix (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`).

---

## Version Roadmap

- **v0.1** (Current) - Dashboard foundation, layouts, services launcher grid, mock containers state modifiers, dynamic charts.
- **v0.2** - Real Ubuntu server telemetry integrations using standard host probes.
- **v0.3** - True Docker integration binding local socket streams through `dockerode` API.
- **v0.4** - Live Home Assistant REST/WS listeners, MQTT event tracking, and dashboard automation indicators.
- **v0.5** - Secure SSH terminal session binding using WebSockets and `xterm.js` console wrappers.
- **v1.0** - Core Smart Home operations dashboard release.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
