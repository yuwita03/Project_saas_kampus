import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';

import { AppController }
from './app.controller';

import { AppService }
from './app.service';

import { UserModule }
from './User/user.module';

import { ProductModule }
from './Product/product.module';

import { OrderModule }
from './Order/order.module';

import { AuthMiddleware }
from './common/auth.middleware';

import { PrismaService }
from './common/prisma.service';

@Module({

  imports: [
    UserModule,
    ProductModule,
    OrderModule,
  ],

  controllers: [
    AppController,
  ],

  providers: [
    AppService,
    PrismaService,
  ],
})

export class AppModule
  implements NestModule {

  configure(
    consumer: MiddlewareConsumer,
  ) {

    consumer
      .apply(AuthMiddleware)
      .forRoutes('*');
  }
}