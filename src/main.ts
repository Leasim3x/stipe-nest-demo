import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Puerto desde env o 3000 por defecto
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  // Mensaje amigable
  console.log(`Proyecto abierto en el puerto: ${port}`);
}
bootstrap();
