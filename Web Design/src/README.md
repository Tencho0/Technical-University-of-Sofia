# MemoryLane

A personal diary for memories: photos with a title, description, date, place and category.
You can add, edit and delete memories, and find them through search, category filter and date sorting.

Course project for Web Design, Technical University of Sofia.

## Requirements

- [.NET SDK 11](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org) with npm

## Running the project

Start the backend and the frontend in two terminals.

**1. Backend (ASP.NET Core Web API)**

```bash
cd MemoryLane.Api
dotnet run
```

The API runs on http://localhost:5080. Swagger UI for testing the endpoints is at
http://localhost:5080/swagger.

**2. Frontend (React + Vite)**

```bash
cd MemoryLane.Client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` request to the backend on port 5080.

## Project structure

```
MemoryLane.Api/                       ASP.NET Core Web API
  Controllers/MemoriesController.cs   HTTP endpoints
  Services/MemoryService.cs           reads and writes the JSON file (with a lock)
  Models/Memory.cs, MemoryCategory.cs
  Data/memories.json                  the stored memories (with demo records)
MemoryLane.Client/                    React + TypeScript frontend
  src/api/client.ts                   Axios instance
  src/hooks/useMemories.ts            all GET/POST/PUT/DELETE requests (TanStack Query)
  src/components/                     Navbar, MemoryCard, MemoryForm, MemoryFilters, state views
  src/pages/                          Home, Memories, Details, Create, Edit, 404
  src/index.css                       Tailwind and the --ink- colour variables
```

Data flow: Frontend → REST API → `MemoryService` → `Data/memories.json`. Changes are written to the
file right away, so they stay after a restart.

## API

| Method | Endpoint             | Purpose              |
| ------ | -------------------- | -------------------- |
| GET    | `/api/memories`      | List all memories    |
| GET    | `/api/memories/{id}` | Get one memory       |
| POST   | `/api/memories`      | Create a memory      |
| PUT    | `/api/memories/{id}` | Edit a memory        |
| DELETE | `/api/memories/{id}` | Delete a memory      |

Categories: `Travel`, `Family`, `Friends`, `Achievements`, `EverydayLife`.

## Pages

| Route                                       | Page                                                        |
| ------------------------------------------- | ----------------------------------------------------------- |
| `/`                                         | Introduction and the latest memories                        |
| `/memories`                                 | Gallery grouped by year, with search, filter and sorting    |
| `/memories/:id`                             | Memory details, edit and delete                             |
| `/memories/create`, `/memories/:id/edit`    | One shared form with validation                             |
| `*`                                         | 404 page with a link to the home page                       |

## Tech stack

- **Frontend:** React, TypeScript, Vite, React Router, TanStack Query, Axios, Material UI, Tailwind CSS
- **Backend:** C#, ASP.NET Core Web API, System.Text.Json, OpenAPI with Swagger UI
- **Storage:** local JSON file, no database
