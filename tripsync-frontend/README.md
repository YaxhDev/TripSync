# TripSync Frontend (React + Vite)

Separate frontend for the TripSync Spring Boot backend.

## Run
1. Start backend (port 8080).
2. `npm install && npm run dev` → http://localhost:3000
   (Vite proxies `/auth` and `/api` to the backend, so no CORS needed in dev.
   Different backend URL: `VITE_API_URL=https://your-api npm run dev`.)

Port 3000 matches `APP_BASE_URL` default in the backend, so invitation e-mail links
(`/invitations/accept?token=...`) open this app.

## Backend notes
- **Invitations:** accept/reject API needs `tripId` in the URL, but the e-mail link only has the token.
  Change `InvitationEmailService` to: `baseUrl + "/invitations/accept?token=" + rawToken + "&tripId=" + tripId`
  for one-click accept. Without it, the page asks the user to pick the trip (from their notifications).
- **Production (separate domain):** add a CORS config in Spring Security (`http.cors(...)` allowing your frontend origin + `Authorization` header).
- No `GET /me`, expense-list or settlement-list endpoints exist, so the app reads the user from the JWT (`sub` = email), and shows balances instead of an expense list.
- Settlement endpoint is `/api/trips/{id}/settlements/settlements` (double path in controller) - the frontend uses it as is.
