import pool from "../db.js";

async function saveBooking({bookingType, vehicleTypeId, partySize, requestPayLoad, breakdown, total}) {
    const result = await pool.query(
        `INSERT INTO booking(booking_type, vehicle_type_id, party_size, request_payload, breakdown, total) VALUES($1, $2, $3, $4, $5, $6) RETURNING id, created_at`,
        [bookingType, vehicleTypeId, partySize, JSON.stringify(requestPayLoad), JSON.stringify(breakdown), total]
    );

    return result.rows[0];
}

async function getSavedBookingRecords(limit = 20) {
    const result = await pool.query(
        `SELECT b.id, b.booking_type, v.label AS vehicle_label, b.party_size, b.breakdown, b.total, b.created_at FROM booking b JOIN vehicle_types v ON v.id = b.vehicle_type_id ORDER BY b.created_at DESC LIMIT $1`, [limit]
    );

    return result.rows;
}

export { saveBooking, getSavedBookingRecords };