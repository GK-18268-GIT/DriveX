import HireCalculatorBase from "./hireCalculatorBase.js";

class LongTourHireCalculator extends HireCalculatorBase {
    addBasePrice(breakdown, pkg, request) {
        breakdown.add(`Package base price(${pkg.package_name}) x ${request.days} days`, Number(pkg.base_price) * request.days);
    }

    addExtraKmCost(breakdown, pkg, request) {
        const allowedKm = Number(pkg.max_km) * request.days;
        const extraKm = Math.max(0, request.totalTravelDistance - allowedKm);
        if(extraKm) {
            breakdown.add(`Extra Km (${extraKm.toFixed(1)}km x ${pkg.extra_km_rate})`, extraKm * Number(pkg.extra_km_rate));
        }
    }

    addWaitingCost(breakdown, pkg, request) {
        const allowedHours = Number(pkg.max_hours) * request.days;
        const extraHours = Math.max(0, request.totalTravelHours - allowedHours);
        if(extraHours) {
            breakdown.add(`Waiting Time (${extraHours.toFixed(1)} hrs x ${pkg.waiting_rate_per_hour})`, extraHours * Number(pkg.waiting_rate_per_hour));
        }
    }

    addOverNightCost(breakdown, pkg, request) {
        const nights = request.days - 1;
        if(nights >= 1) {
            breakdown.add(
        `Driver overnight allowance x${nights} night(s)`, Number(pkg.driver_overnight_rate) * nights);
            breakdown.add(
        `Vehicle night park fee x${nights} night(s)`, Number(pkg.vehicle_night_park_rate) * nights);
        }
    }
}

export default LongTourHireCalculator;

