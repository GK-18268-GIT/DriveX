import express from "express";
import tariffRoutes from "./routes/tariffRoute.js";
import authRoutes from './routes/authRouter.js';
import vehicleRoutes from './routes/vehicleRoute.js';
import cors from "cors";
import 'dotenv/config'

const app = express();
const PORT = process.env.PORT || 4000

app.use(cors());
app.use(express.json());

app.use("/api/v1", tariffRoutes);

app.get("/api/v1", (req, res) => {
    res.json({ status: "ok"})
});

app.use('/api/v1/auth', authRoutes);

app.use('/api/v1', vehicleRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
});

