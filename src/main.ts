import { NestFactory }                  from '@nestjs/core';
import { ValidationPipe, Logger }       from '@nestjs/common';
import { AppModule }                    from './app.module';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';


async function bootstrap() {
  const app    = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:            true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors();

    // ── Swagger ────────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('API de Adopción de Animales')
    .setDescription('Gestión de animales, usuarios y solicitudes de adopción')
    .setVersion('1.0')
    .addBearerAuth()        // habilita el botón "Authorize" para JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  // La UI queda en http://localhost:3000/api/docs
  // El JSON queda en http://localhost:3000/api/docs-json

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  logger.log(`Servidor en http://localhost:${port}/api`);
}
bootstrap();