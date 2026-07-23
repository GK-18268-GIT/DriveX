import pool from '../db.js';

async function findUserByEmail(email) {
    const result = await pool.query(
        `SELECT id, username, email, password_hash, role, address, telephone, nic FROM users WHERE email = $1`,
        [email]
    );
    return result.rows[0] || null;
}

async function createUser({ username, email, passwordHash, address, telephone, nic }) {
    const result = await pool.query(
        `INSERT INTO users(username, email, password_hash, address, telephone, nic) 
         VALUES($1, $2, $3, $4, $5, $6) 
         RETURNING id, username, email, role, address, telephone, nic`,
        [username, email, passwordHash, address, telephone, nic]
    );
    return result.rows[0] || null;
}
export { findUserByEmail, createUser };