import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const PORT = process.env.PORT ?? 3000

  app.use(helmet())
  app.enableCors()

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: false
  }));

  // upload static
  app.useStaticAssets(join(process.cwd(), "uploads"), {
    prefix: "/uploads"
  })

  //sawgger
    const config = new DocumentBuilder()
    .setTitle('Lesson')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api_docs', app, documentFactory);
  
  await app.listen(PORT, () => {
    console.log("Root Api for APP: http://localhost:" + PORT);
    console.log("Swagger for APP: http://localhost:4001/api_docs");
  });
}
bootstrap();
