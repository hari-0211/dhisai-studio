# Dhisai Backend

Express API for the Dhisai contact form.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`).
3. Configure `GMAIL_ADDRESS` and `GMAIL_APP_PASSWORD` to send submission notifications.
4. Install dependencies and start the server:

```powershell
npm install
npm start
```

The API runs on `http://localhost:3001` by default.

## Endpoints

- `GET /health` - server health check
- `POST /api/leads` - submit a contact-form lead

## Render deployment

The root `render.yaml` defines the backend web service. In Render, create a new
Blueprint from this GitHub repository and provide the environment variables
marked as secret, including a newly generated Gmail App Password. Do not commit
`.env` or put credentials in GitHub.

After Render creates the service, copy its public URL into the GitHub repository
Actions secret `VITE_API_URL` (for example, `https://dhisai-backend.onrender.com`)
and redeploy the Pages workflow. The Render blueprint configures CORS for the
published GitHub Pages origin.
