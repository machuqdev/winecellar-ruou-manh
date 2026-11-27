try {
  process.loadEnvFile();
} catch {
  // .env optional in serverless environments like Vercel
}
