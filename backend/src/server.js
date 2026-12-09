import 'dotenv/config';
import app from './app.js';

const port = Number(process.env.PORT || 3001);

if (!process.env.SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY)) {
  console.warn('Warning: Supabase is not configured. POST /api/leads will return 503 until configuration is added.');
}
if (!process.env.GMAIL_ADDRESS || !process.env.GMAIL_APP_PASSWORD) {
  console.warn('Warning: Gmail is not configured. Contact submissions will be saved but email notifications will not be sent.');
}

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
