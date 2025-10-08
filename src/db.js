import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  user: 'trial-server',
  host: 'localhost',
  database: 'trial-db',
  password: '1234@Test',
  port: 5432,
});

export const checkTables = async () => {
  const queryUsers = `
    CREATE TABLE IF NOT EXISTS users (
      user_id SERIAL PRIMARY KEY,
      name VARCHAR(100),
      address VARCHAR(200)
    );`;
  
  const queryParent = `
    CREATE TABLE IF NOT EXISTS parent_user (
      parent_id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
      parent_name VARCHAR(100)
    );`;

  await pool.query(queryUsers);
  await pool.query(queryParent);
  console.log('Tables checked');
};
