"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnvironment = validateEnvironment;
function requireValue(key, value) {
    if (!value || value.trim().length === 0) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
}
function validateEnvironment(config) {
    const port = Number(config.PORT ?? 4000);
    if (!Number.isInteger(port) || port <= 0) {
        throw new Error("PORT must be a positive integer");
    }
    return {
        PORT: port,
        NODE_ENV: config.NODE_ENV ?? "development",
        API_PREFIX: config.API_PREFIX ?? "api/v1",
        CORS_ORIGIN: config.CORS_ORIGIN ?? "http://localhost:3000",
        DATABASE_URL: requireValue("DATABASE_URL", config.DATABASE_URL),
        JWT_ACCESS_SECRET: requireValue("JWT_ACCESS_SECRET", config.JWT_ACCESS_SECRET),
        JWT_REFRESH_SECRET: requireValue("JWT_REFRESH_SECRET", config.JWT_REFRESH_SECRET),
        JWT_ACCESS_TTL: config.JWT_ACCESS_TTL ?? "15m",
        JWT_REFRESH_TTL: config.JWT_REFRESH_TTL ?? "30d",
    };
}
