import pool from "../db.js";

async function saveBooking({bookingType, vehicleTypeId, partySize, requestPayLoad, breakdown, total, userId}) {
    const result = await pool.query(
        `INSERT INTO booking(booking_type, vehicle_type_id, party_size, request_payload, breakdown, total, user_id) VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING id, created_at`,
        [bookingType, vehicleTypeId, partySize, JSON.stringify(requestPayLoad), JSON.stringify(breakdown), total, userId]
    );

    return result.rows[0];
}

async function getRecentBookings(limit = 50) {
    const result = await pool.query(
        `SELECT b.id, b.booking_type, v.label AS vehicle_label, b.party_size, b.total, b.created_at
         FROM booking b
         JOIN vehicle_types v ON v.id = b.vehicle_type_id
         ORDER BY b.created_at DESC
         LIMIT $1`,
        [limit]
    );
    return result.rows;
}

async function getBookingRecordsByUserId(userId) {
    const result = await pool.query(
        `SELECT b.id, b.booking_type, v.label AS vehicle_label, b.party_size, b.total, b.created_at FROM booking b JOIN vehicle_types v ON v.id = b.vehicle_type_id WHERE b.user_id = $1 ORDER BY b.created_at DESC LIMIT 50`,
        [userId]
    );
    return result.rows;
}

export { saveBooking, getRecentBookings, getBookingRecordsByUserId };