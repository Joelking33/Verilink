"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const cookie_parser_1 = require("cookie-parser");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, cookie_parser_1.default)());
    app.setGlobalPrefix("api");
    app.enableCors({
        origin: process.env.WEB_PUBLIC_URL || "http://localhost:3000",
        credentials: true,
    });
    await app.listen(process.env.API_PORT || 3001);
}
bootstrap();
//# sourceMappingURL=main.js.map