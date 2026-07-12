import TariffFactory from "../factories/tariffFactory.js";
import capacityValidation from "../validation/capacity.validation.js"
import CostBreakdown from "./costBreakdown.js";

class HireCalculatorBase {
    async calculate(request) {
        const {vehicleTypeCode, packageName, capacity} = request;
        const {vehicleType, package:pkg} = await TariffFactory.getHirePackages(vehicleTypeCode, packageName);
        capacityValidation.validateCapacity(vehicleType, capacity, 1)

        const breakdown = new CostBreakdown();

        this.addBasePrice(breakdown, pkg, request);
        this.addExtraKmCost(breakdown, pkg, request);
        this.addWaitingCost(breakdown, pkg, request);
        this.addOverNightCost(breakdown, pkg, request);

        return {breakdown, vehicleType};

    }

    addBasePrice(breakdown, pkg, request) {
        breakdown.add(`Package base price: ${pkg.package_name}`, Number(pkg.base_price))
    }
    addExtraKmCost(breakdown, pkg, request) {
        const extraKm = Math.max(0, request.travelledDistance - Number(pkg.max_km));
        if(extraKm) {
            breakdown.add(`Extra Km: (${extraKm.toFixed(1)} km x ${pkg.extra_km_rate})`, extraKm * Number(pkg.extra_km_rate));
        }
    }
    addWaitingCost(breakdown, pkg, request) {
        const extraHours = Math.max(0, request.travelledTime - Number(pkg.max_hours));
        if(extraHours) {
            breakdown.add(`Extra Hours: (${extraHours.toFixed(1)} hours x ${pkg.waiting_rate_per_hour})`, extraHours * Number(pkg.waiting_rate_per_hour));
        }
    }
    addOverNightCost(breakdown, pkg, request) {

    }
}

export  default HireCalculatorBase;