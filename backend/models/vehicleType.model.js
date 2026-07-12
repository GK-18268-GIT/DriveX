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

export { getVehicleTypes, getVehicleTypesByCode };

// Keep default export for backward compatibility
export default { getVehicleTypes, getVehicleTypesByCode };