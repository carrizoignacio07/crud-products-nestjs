import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  console.log('[BOOT] Starting NestJS');

  const app = await NestFactory.create(AppModule);

  console.log('[BOOT] NestJS created');
  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('CRUD Products')
    .setDescription('CRUD Products')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.enableCors();
  const port = Number(process.env.PORT) || 3000;

  await app.listen(port, '0.0.0.0');

  console.log('[BOOT] HTTP server listening');
  console.log(`NestJS listening on port ${port}`);
}
await bootstrap();
