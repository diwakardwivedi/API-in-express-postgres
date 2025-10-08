import express from 'express';
import dotenv from 'dotenv';
import viewUser from './routes/viewUser.js';
import addUser from './routes/addUser.js';
import deleteUser from './routes/deleteUser.js';
import { pool, checkTables } from './db.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/v1/task/users', viewUser);
app.use('/v1/task/users', addUser);
app.use('/v1/task/users', deleteUser);

// to close the server safely
const shutdown = async (server) => {
  console.log('\nShutting down...');
  await pool.end();
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
};

// to start the server
async function startServer() {
  try {
    await pool.connect();
    console.log('Connected to Postgres');

    await checkTables();
    console.log('Required tables exist. Starting server...');

    const server = app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}/`);
    });

    // Handle shutdown signals
    process.on('SIGINT', () => shutdown(server));

  } catch (err) {
    console.error('Startup error:', err.message || err);
    process.exit(1);
  }
}

startServer();
