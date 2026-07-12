import DayTourHireCalculator from "../calculators/dayTourHireCalculator.js";
import LongTourHireCalculator from "../calculators/longTourHireCalculator.js";

const dayResult = await new DayTourHireCalculator().calculate({
    vehicleTypeCode: "LARGE_CAR",
    packageName: "100KM_PER_DAY",
    travelledDistance: 135,
    travelledTime: 9.5,
    capacity: 6,
});
console.log("DAY TOUR:", dayResult.breakdown.items, dayResult.breakdown.total);

const longResult = await new LongTourHireCalculator().calculate({
    vehicleTypeCode: "VAN",
    packageName: "200KM_PER_DAY",
    days: 4,
    totalTravelDistance: 850,
    totalTravelHours: 42,
    capacity: 9,
});
console.log("LONG TOUR:", longResult.breakdown.items, longResult.breakdown.total);