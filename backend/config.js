
const config = {
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiration: process.env.JWT_SECRET_EXPIRATION,
    port: process.env.PORT || 4000,
};

export default config;