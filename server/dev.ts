try {
  process.loadEnvFile();
} catch {
  // .env optional; uses environment variables or local JSON fallback
}

import { app } from '../backend/app.js';

const PORT = Number(process.env.API_PORT || 3001);

app.listen(PORT, '127.0.0.1', () => {
  console.log(`[winecellar-api] listening on http://127.0.0.1:${PORT}`);
});
