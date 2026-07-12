import pool from '../db.js';
import vehicleTypeModel from '../models/vehicleType.model.js';

class TariffFactory {
    static async getRentTariff(vehicleTypeByCode) {
        const vehicleType = await vehicleTypeModel.getVehicleTypesByCode(vehicleTypeByCode)
        if(!vehicleType) {
            throw new Error(`Unknow vehicle type: ${vehicleTypeByCode}`)
        }

        const result = await pool.query(
            'Select daily_rate, weekly_rate, monthly_rate, daily_driver_cost, relocation_rate_per_km From rent_tariffs Where vehicle_type_id = $1',
             [vehicleType.id]
        );

        if(result.rows.length === 0) {
            throw new Error(`No tariff record found for: ${vehicleTypeByCode}`)
        }

        //console.log('TARIFF DEBUG:', result.rows[0]);
        return { vehicleType, tariff: result.rows[0] };
    }

    static async getHirePackages(vehicleTypeByCode, packageName) {
        const vehicleType = await vehicleTypeModel.getVehicleTypesByCode(vehicleTypeByCode)
        if(!vehicleType) {
            throw new Error(`Unknow vehicle type: ${vehicleTypeByCode}`)
        }

        const result = await pool.query(
            'SELECT package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate FROM hire_packages WHERE vehicle_type_id = $1 AND package_name = $2',
            [vehicleType.id, packageName.toUpperCase()]
        );

        if(result.rows.length === 0) {
            throw new Error(`${packageName} is not available for ${vehicleTypeByCode}`)
        }

        return { vehicleType, package: result.rows[0] };
    }

    static async getPackageListForVehicle (vehicleTypeByCode) {
        const vehicleType = await vehicleTypeModel.getVehicleTypesByCode(vehicleTypeByCode)
        if(!vehicleType) {
            throw new Error(`Unknow vehicle type: ${vehicleTypeByCode}`)
        }

        const result = await pool.query(
            'SELECT package_name, base_price, max_km, max_hours FROM hire_packages WHERE vehicle_type_id = $1 ORDER BY package_name',
            [vehicleType.id]
        )

        return result.rows;
    }
}

export default TariffFactory;