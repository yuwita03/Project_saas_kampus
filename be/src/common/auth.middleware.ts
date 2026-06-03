// src/common/auth.middleware.ts

import {
  Injectable,
  NestMiddleware,
} from '@nestjs/common';

import { PrismaService }
from './prisma.service';

@Injectable()
export class AuthMiddleware
  implements NestMiddleware {

  constructor(
    private prismaService: PrismaService,
  ) {}

  async use(
    req: any,
    res: any,
    next: (error?: any) => void,
  ) {

    const authHeader =
      req.headers['authorization'];

    console.log(
      "AUTH HEADER:",
      authHeader,
    );

    if (!authHeader) {
      return next();
    }

    const token =
      authHeader.startsWith(
        'Bearer '
      )
        ? authHeader.substring(7)
        : authHeader;

    console.log(
      "TOKEN:",
      token,
    );

    const user =
      await this.prismaService.user.findFirst({
        where: {
          token,
        },
      });

    console.log(
      "USER:",
      user,
    );

    if (user) {
      req.user = user;
    }

    next();
  }
}