import TariffFactory from "../factories/tariffFactory.js";
import capacityValidation from "../validation/capacity.validation.js";
import CostBreakdown from "./costBreakdown.js";

class RentCalculator {

    async calculate(request) {
        const { vehicleTypeCode, numOfVehicle, days, withDriver, capacity, relocationDistanceKm  } = request;
        const { vehicleType, tariff } = await TariffFactory.getRentTariff(vehicleTypeCode)
        capacityValidation.validateCapacity(vehicleType, capacity, numOfVehicle)

        let breakdown = new CostBreakdown();
        let remainingDays = days;

        // Monthly rate
        const months = Math.floor(remainingDays / 30);
        remainingDays -= months * 30;
        if(months) {
            breakdown.add(`Monthly rent x ${months}`, tariff.monthly_rate * months)
        }

        // Weekly rate
        const weeks = Math.floor(remainingDays / 7);
        remainingDays -= weeks * 7;
        if(weeks) {
            breakdown.add(`Weekly rent x ${weeks}`, tariff.weekly_rate * weeks)
        }

        // Daily rate
        if(remainingDays) {
            breakdown.add(`Daily rent x ${remainingDays}`, tariff.daily_rate * remainingDays)
        }

        // With Driver
        if(withDriver) {
            breakdown.add(`Driver cost x${days}`, tariff.daily_driver_cost * days);
        }

        const distance = Number(relocationDistanceKm) || 0;
        if (distance > 0.5) {
            breakdown.add(
                `Relocation fee (${distance.toFixed(1)} km x ${tariff.relocation_rate_per_km})`,
                distance * tariff.relocation_rate_per_km
            );
        }

        if(numOfVehicle > 1) {
            const totalVehicle = breakdown.total;
            const extraVehicleCost = totalVehicle * (numOfVehicle - 1);
            breakdown.add(`Subtotal x${numOfVehicle - 1} additional vehicle(s)`, extraVehicleCost);
        }

        return { breakdown, vehicleType}

    }

}

export default RentCalculator;