import jwt from 'jsonwebtoken';
import config from '../config.js';

export function authenticate(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if(!token) {
        return res.status(401).json({
            error: "No token found!"
        });
    };

    try {
        const decoded = jwt.verify(token, config.jwtSecret);
        req.user = decoded;
        next();
    } catch(err) {
        return res.status(401).json({
            error: "Invalid or expired token!"
        });
    };

}

export function adminRequired(req, res, next) {
        if(req.user?.role !== 'ADMIN') {
            return res.status(403).json({
                error: "Admin access required!"
            });
        };

        next();
    }
