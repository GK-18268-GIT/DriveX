import pool from '../db.js';

async function getVehicleTypes() {
    const vehicleTypes = await pool.query(
        'Select id, code, label, capacity From vehicle_types Order By capacity'
    );
    return vehicleTypes.rows;
}

async function getVehicleTypesByCode(code) {
    const vehicleTypeByCode = await pool.query(
        'Select id, code, label, capacity From vehicle_types Where code = $1', 
        [code.toUpperCase()]
    );
    return vehicleTypeByCode.rows[0] || null;
}

async function getAllVehicles() {
    const result = await pool.query(
        `SELECT vd.id, vd.vehicle_id, vd.reg_number, vd.seater, vd.image_url, vd.is_active, vt.label AS vehicle_type_label, vt.code AS vehicle_type_code FROM vehicle_data vd JOIN vehicle_types vt ON vt.id = vd.vehicle_type_id WHERE vd.is_active = true ORDER BY vt.code, vd.vehicle_id`
    );
    return result.rows;
}

async function getVehicleById(id) {
    const result = await pool.query(
        `SELECT vd.id, vd.vehicle_id, vd.reg_number, vd.seater, vd.image_url, vt.label AS vehicle_type_label, vt.code AS vehicle_type_code FROM vehicle_data vd JOIN vehicle_types vt ON vt.id = vd.vehicle_type_id WHERE vd.id = $1`,
        [id]
    );
    return result.rows[0] || null;
}

async function addNewVehicle({ vehicleTypeId, vehicleId, regNumber, seater, imageUrl }) {
    const result = await pool.query(
        `INSERT INTO vehicle_data(vehicle_type_id, vehicle_id, reg_number, seater, image_url) VALUES($1, $2, $3, $4, $5)
        RETURNING id, vehicle_type_id, vehicle_id, reg_number, seater, image_url, is_active`,
        [vehicleTypeId, vehicleId, regNumber, seater, imageUrl]
    );
    return result.rows[0] || null;
}

async function updateExistVehicle(id, { vehicleTypeId, vehicleId, regNumber, seater, imageUrl }) {
    const result = await pool.query(
        `UPDATE vehicle_data SET vehicle_type_id = $1, vehicle_id = $2, reg_number = $3, seater = $4, image_url = $5 WHERE id = $6
         RETURNING id, vehicle_type_id, vehicle_id, reg_number, seater, image_url, is_active`,
        [vehicleTypeId, vehicleId, regNumber, seater, imageUrl, id]
    );
    return result.rows[0] || null;
}

async function deactivateVehicle(id) {
    const result = await pool.query(
        `UPDATE vehicle_data SET is_active = false WHERE id = $1 RETURNING id, is_active`,
        [id]
    );
    return result.rows[0] || null;
}

export { getVehicleTypes, getVehicleTypesByCode, getAllVehicles, getVehicleById, addNewVehicle, updateExistVehicle, deactivateVehicle };

// Keep default export for backward compatibility
export default { getVehicleTypes, getVehicleTypesByCode, getAllVehicles, getVehicleById, addNewVehicle, updateExistVehicle, deactivateVehicle };