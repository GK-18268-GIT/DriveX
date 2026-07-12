import RentCalculator from "../calculators/rentCalculator.js";

const result = await new RentCalculator().calculate({
    vehicleTypeCode: "SMALL_CAR",
    numOfVehicle: 1,
    days: 10,
    withDriver: true,
    relocationDistanceKm: 20,
    capacity: 4,
});

console.log(result.breakdown.items);
console.log("TOTAL:", result.breakdown.total);
