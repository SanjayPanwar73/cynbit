# Cynbit Project Intelligence

A responsive project discovery experience with a React/Vite frontend and an Express/MongoDB REST API.

## Requirements

- Node.js 20 or newer
- MongoDB Atlas database (or a local MongoDB instance)

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `ADMIN_TOKEN`.
3. Start the frontend and API: `npm run dev`
4. Open `http://localhost:5173`. The API listens on port 4000 and Vite proxies `/api` requests.

Without a MongoDB URI the health endpoint and validation still run, but submissions cannot be persisted. Never commit `.env` or expose its values in frontend code.

## API

- `GET /api/health` — liveness check.
- `POST /api/inquiries` — validate and create an inquiry; returns `201` with the created ID.
- `GET /api/admin/inquiries` — returns the latest 200 inquiries; requires `Authorization: Bearer <ADMIN_TOKEN>`.

The admin endpoint is deliberately protected by a server-side token. For a production deployment, put it behind an authenticated admin identity and add rate limiting, audit logging, and pagination. The prototype does not put the admin token into the browser bundle.

## Production build and deployment

Run `npm run build` to create `dist/`. Deploy that static output to a static host and deploy the Node server separately, or configure a reverse proxy to serve the built app and forward `/api` to the API process. Set `MONGODB_URI`, `ADMIN_TOKEN`, `CLIENT_ORIGIN`, and `PORT` in the server environment. Restrict the Atlas network access list to trusted deployment egress addresses.

## Verification

Run `npm test` for API validation, creation, and admin authorization checks. Run `npm run test:live` with `MONGODB_URI` and `ADMIN_TOKEN` configured to submit a clearly labeled temporary inquiry, verify it appears in the admin API, and remove it. Run `npm run build` to check the production frontend bundle.
