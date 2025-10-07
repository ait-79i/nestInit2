import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set global API prefix
  app.setGlobalPrefix('api');

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Keyword Helper API')
    .setDescription('The Keyword Helper API documentation')
    .setVersion('1.0')
    .addTag('App')
    .addTag('auth', 'Authentication operations')
    .addTag('users', 'User management operations')
    .addTag('app-config', 'Application configuration management')
    .addTag('projects', 'Project management operations')
    .addTag('ips', 'IP address management and security')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: http://localhost:${process.env.PORT ?? 3000}`);
  console.log(`API endpoints: http://localhost:${process.env.PORT ?? 3000}/api`);
  console.log(`Swagger documentation: http://localhost:${process.env.PORT ?? 3000}/docs`);
}
bootstrap();
