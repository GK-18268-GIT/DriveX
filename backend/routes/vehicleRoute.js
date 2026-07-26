import { Router } from 'express';
import { getAllVehicles, getVehicleById, addNewVehicle, updateExistVehicle, deactivateVehicle } from '../models/vehicleType.model.js';
import { authenticate, adminRequired } from '../middleware/auth.middleware.js';

const router = Router();

router.get("/vehicles", authenticate, adminRequired, async (req, res) => {
    try {
        const getVehicles = await getAllVehicles();
        res.json(getVehicles);
    } catch (error) {
       const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        }) 
    }
});

router.get("/vehicles/:id", authenticate, adminRequired, async (req, res) => {
    try {
        const getVehiclesById = await getAllVehiclesById(req.params.id);
        res.json(getVehiclesById);
    } catch (error) {
       const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        }) 
    }
});

router.post("/vehicles", authenticate, adminRequired, async(req, res) => {
    try {
        const addVehicle = await addNewVehicle(req.body);
        res.json(addVehicle);
    } catch (error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

router.put("/vehicles/:id", authenticate, adminRequired, async(req,res) => {
    try {
        const updateVehicle = await updateExistVehicle(req.params.id, req.body);
        res.json(updateVehicle);
    } catch (error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

router.delete("/vehicles/:id", authenticate, adminRequired, async(req,res) => {
    try {
        const deactivated = await deactivateVehicle(req.params.id);
        res.json(deactivated)
    } catch (error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        })
    }
});

export default router;

