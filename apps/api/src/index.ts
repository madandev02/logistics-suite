import { env } from './config/env.js';
import { app } from './app.js';
import { pool } from './services/db.js';

const server = app.listen(env.PORT, () => {
  console.log(`Logistics Suite API listening on port ${env.PORT}`);
});

async function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down API...`);
  server.close(() => {
    void pool.end().finally(() => process.exit(0));
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));