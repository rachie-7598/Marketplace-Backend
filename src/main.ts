import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule,{cors: true});
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips properties not defined in your DTO
      forbidNonWhitelisted: true, // Throws a 400 error if unknown properties are sent
      transform: true, // Automatically converts payloads to DTO instances & primitive types
    }),
  );
  
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();