# Dhisai Backend

Express API for the Dhisai contact form.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
3. Install dependencies and start the server:

```powershell
npm install
npm start
```

The API runs on `http://localhost:3001` by default.

## Endpoints

- `GET /health` - server health check
- `POST /api/leads` - submit a contact-form lead
