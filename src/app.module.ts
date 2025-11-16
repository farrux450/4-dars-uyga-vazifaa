import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductModule } from './module/product/product.module';
import { Product } from './module/product/entities/product.entity';
import { AuthModule } from './module/auth/auth.module';
import { Auth } from './module/auth/entities/auth.entity';
import { ThrottlerModule } from '@nestjs/throttler';
import { UploadModule } from './module/upload/upload.module';


@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: "postgres",
      port: 5432,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      username: "postgres",
      models: [Product, Auth],
      autoLoadModels: true,
      synchronize: true,
      logging: false
    }),
    ProductModule,
    AuthModule,
    UploadModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 1000,
          limit: 3,
        },
      ],
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
