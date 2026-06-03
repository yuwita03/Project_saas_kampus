import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Patch,
  Post,
  Param,
} from '@nestjs/common';

import { UserService } from './user.service';

import { WebResponse } from 'src/model/web.model';

import {
  LoginUserRequest,
  RegisterUserRequest,
  UpdateUserRequest,
  UserResponse,
} from 'src/model/user.model';

import { Auth } from 'src/common/auth.decorator';

import type { User } from '@prisma/client';

@Controller('/api/users')
export class UserController {

  constructor(
    private userService: UserService,
  ) {}

  @Post()
  @HttpCode(200)
  async register(
    @Body()
    request: RegisterUserRequest,
  ): Promise<WebResponse<UserResponse>> {

    const result =
      await this.userService.register(
        request,
      );

    return {
      data: result,
    };
  }

  @Post('/login')
  @HttpCode(200)
  async login(
    @Body()
    request: LoginUserRequest,
  ): Promise<WebResponse<UserResponse>> {

    const result =
      await this.userService.login(
        request,
      );

    return {
      data: result,
    };
  }

  @Get()
  @HttpCode(200)
  async getAll():
    Promise<WebResponse<UserResponse[]>> {

    const result =
      await this.userService.getAll();

    return {
      data: result,
    };
  }

  @Get('/current')
  @HttpCode(200)
  async get(
    @Auth() user: User,
  ): Promise<WebResponse<UserResponse>> {

    const result =
      await this.userService.get(user);

    return {
      data: result,
    };
  }

@Patch('/:username')
@HttpCode(200)
async update(
  @Param('username') username: string,

  @Body()
  request: UpdateUserRequest,
): Promise<WebResponse<UserResponse>> {

  const result =
    await this.userService.update(
      username,
      request,
    );

  return {
    data: result,
  };
}

  @Delete('/current')
  @HttpCode(200)
  async logout(
    @Auth() user: User,
  ): Promise<WebResponse<boolean>> {

    const result =
      await this.userService.logout(
        user,
      );

    return {
      data: result,
    };
  }

@Delete('/:username')
@HttpCode(200)
async delete(
  @Param('username')
  username: string,
): Promise<WebResponse<boolean>> {

  const result =
    await this.userService.delete(
      username,
    );

  return {
    data: result,
  };
}
}
