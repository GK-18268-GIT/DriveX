import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    host: process.env.PG_HOST || 'localhost',
    port: process.env.PG_PORT || '5432',
    database: process.env.PG_DATABASE || 'drivex',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD || '1234',
});

pool.on('error', (err) => {
    console.error('Unexpected Postgres pool error:', err);
});

export default pool;

