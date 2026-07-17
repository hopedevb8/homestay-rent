"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const apiPrefix = process.env.API_PREFIX ?? "api/v1";
    const corsOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);
    app.setGlobalPrefix(apiPrefix);
    app.enableCors({
        origin: corsOrigins,
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    const port = Number(process.env.PORT ?? 4000);
    await app.listen(port);
}
void bootstrap();
