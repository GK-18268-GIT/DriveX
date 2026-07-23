import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import { findUserByEmail, createUser } from '../models/users.model.js';
import config from '../config.js';

const router = Router();

router.post("/register", async(req, res) => {
    try {
        const { username, email, password, address, telephone, nic } = req.body;

        console.log('Register body:', req.body)

        const existingUser = await findUserByEmail(email);
        if(existingUser) {
            return res.status(409).json({
                error: "Email already registered!"
            });
        };

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await createUser({
            username, email, passwordHash, address, telephone, nic
        });

        const token = jwt.sign(
            { id: user.id, role: user.role },
            config.jwtSecret, 
            {expiresIn: config.jwtExpiration}
        )

        res.status(201).json({
            token, user
        })

        

    } catch (error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        });
    }
});

router.post("/login", async(req, res) => {
    try {
        const { email, password } = req.body;

        const user = await findUserByEmail(email);
        if(!user) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        };

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if(!isPasswordValid) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        };

        const token = jwt.sign(
            { id: user.id, role: user.role },
            config.jwtSecret,
            { expiresIn: config.jwtExpiration }
        );

        const { password_hash, ...safeUser } = user;
        res.status(200).json({
            token, user: safeUser
        });
        
    } catch (error) {
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            error: error.message
        });
    }

});

export default router;