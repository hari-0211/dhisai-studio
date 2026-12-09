import 'dotenv/config';
import app from './app.js';

const port = Number(process.env.PORT || 3001);

if (!process.env.SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY)) {
  console.warn('Warning: Supabase is not configured. POST /api/leads will return 503 until configuration is added.');
}

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
