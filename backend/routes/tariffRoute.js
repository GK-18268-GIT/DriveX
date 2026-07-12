import { Router } from "express";
import RentCalculator from "../calculators/rentCalculator.js"
import DayTourHireCalculator from "../calculators/dayTourHireCalculator.js";
import LongTourHireCalculator from "../calculators/longTourHireCalculator.js";
import TariffFactory from "../factories/tariffFactory.js";
import {saveBooking} from "../models/booking.model.js";
import { getVehicleTypes } from "../models/vehicleType.model.js";
// import { PartySizeExceededError } from "../validation/capacity.validation.js";

const app = Router();

app.post("/rent", async (req, res) => {
    try {
        const calculator = new RentCalculator();
        const result = await calculator.calculate(req.body);

        const savedBooking = await saveBooking({
            bookingType: 'RENT',
            vehicleTypeId: result.vehicleType.id,
            partySize: req.body.capacity,
            requestPayLoad: req.body,
            breakdown: result.breakdown,
            total: result.breakdown.total,
        });

        res.json({
            ...result.breakdown,
            vehicleType: result.vehicleType.label
    });
    } catch(error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

app.post("/hire/day-tour", async (req, res) => {
    try {
        const calculator = new DayTourHireCalculator();
        const result = await calculator.calculate(req.body);

        const saveDayTour = await saveBooking({
            bookingType: 'DAY_TOUR',
            vehicleTypeId: result.vehicleType.id,
            partySize: req.body.capacity,
            requestPayLoad: req.body,
            breakdown: result.breakdown,
            total: result.breakdown.total,
        });

        res.json({
            ...result.breakdown,
            vehicleType: result.vehicleType.label
        });
    } catch(error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

app.post("/hire/long-tour", async (req, res) => {
    try {
        const calculator = new LongTourHireCalculator();
        const result = await calculator.calculate(req.body);

        const saveLongTour = await saveBooking({
            bookingType: 'LONG_TOUR',
            vehicleTypeId: result.vehicleType.id,
            partySize: req.body.capacity,
            requestPayLoad: req.body,
            breakdown: result.breakdown,
            total: result.breakdown.total,
        });

        res.json({
            ...result.breakdown,
            vehicleType: result.vehicleType.label
        });
    } catch(error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

app.get("/vehicle-types", async (req, res) => {
    try {
        const vehicleTypes = await getVehicleTypes();
        res.json(vehicleTypes);
    } catch(error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

app.get("/vehicle-types/:code/packages", async (req, res) => {
    try{
        const packages = await TariffFactory.getPackageListForVehicle(req.params.code);
        res.json(packages)
    } catch(error){
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

export default app;