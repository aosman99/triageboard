# TriageBoard

A ticket tracker with an AI triage agent. The agent suggests a priority and an assignee for each new ticket, and a person approves or rejects every suggestion before anything changes.

## Tech stack

- Back end: Node.js
- Database: PostgreSQL
- Front end: React
- Language: TypeScript

## Status

In progress. The API skeleton with a health endpoint is built.

## How to run

1. Open a terminal in `apps/api`
2. Install the libraries: `npm install`
3. Start the server: `npm run dev`
4. Check it is alive: `curl -i http://localhost:3000/health` (expect status 200 and `{"status":"ok"}`)
5. Check the types: `npm run typecheck`