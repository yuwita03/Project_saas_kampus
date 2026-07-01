
import {
  Injectable,
  HttpException,
} from '@nestjs/common';

import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

import { ValidationService } from '../common/validation.service';

import {
  LoginUserRequest,
  RegisterUserRequest,
  UpdateUserRequest,
  UserResponse,
} from '../model/user.model';

import { PrismaService } from '../common/prisma.service';

import { UserValidation } from './user.validation';

import { v4 as uuid } from 'uuid';

import * as bcrypt from 'bcrypt';

import { User } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(
    private validationService: ValidationService,


    private prismaService: PrismaService,
  ) {}

  async register(
    request: RegisterUserRequest,
  ): Promise<UserResponse> {


    const registerRequest: RegisterUserRequest =
      this.validationService.validate(
        UserValidation.REGISTER,
        request,
      );

    const totalUserWithSameUsername =
      await this.prismaService.user.count({
        where: {
          username:
            registerRequest.username,
        },
      });

    if (totalUserWithSameUsername != 0) {
      throw new HttpException(
        'Username already exists',
        400,
      );
    }

    const totalUserWithSameEmail =
      await this.prismaService.user.count({
        where: {
          email:
            registerRequest.email,
        },
      });

    if (totalUserWithSameEmail != 0) {
      throw new HttpException(
        'Email already exists',
        400,
      );
    }

    registerRequest.password =
      await bcrypt.hash(
        registerRequest.password,
        10,
      );

    const user =
      await this.prismaService.user.create({
        data: registerRequest,
      });

    return {
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
  
  async delete(
  username: string,
): Promise<boolean> {

  const existingUser =
    await this.prismaService.user.findUnique({
      where: {
        username,
      },
    });

  if (!existingUser) {
    throw new HttpException(
      "User not found",
      404,
    );
  }

  await this.prismaService.user.delete({
    where: {
      username,
    },
  });

  return true;
}

async login(request: LoginUserRequest) {
  console.log("LOGIN:", request);

  const user = await this.prismaService.user.findUnique({
    where: { username: request.username },
  });

  console.log("USER DB:", user);

  if (!user) {
    throw new HttpException('Invalid username or password', 401);
  }

  const valid = await bcrypt.compare(
    request.password,
    user.password,
  );

  console.log("PASSWORD VALID:", valid);

  if (!valid) {
    throw new HttpException('Invalid username or password', 401);
  }

  const token = uuid();

  const updated = await this.prismaService.user.update({
    where: { username: request.username },
    data: { token },
  });

  return {
    username: updated.username,
    email: updated.email,
    name: updated.name,
    role: updated.role,
    token: updated.token,
  };
}

async get(
    user: User,
  ): Promise<UserResponse> {

    return {
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

async update(
  username: string,
  request: UpdateUserRequest,
): Promise<UserResponse> {

  const updateRequest =
    this.validationService.validate(
      UserValidation.UPDATE,
      request,
    );

  const existingUser =
    await this.prismaService.user.findUnique({
      where: {
        username,
      },
    });

  if (!existingUser) {
    throw new HttpException(
      "User not found",
      404,
    );
  }

  

let data: any = {};

if (updateRequest.username) {
  data.username =
    updateRequest.username;
}

if (updateRequest.email) {
  data.email =
    updateRequest.email;
}

if (updateRequest.name) {
  data.name =
    updateRequest.name;
}
if (updateRequest.role) {
  data.role = updateRequest.role;
}
  if (
    updateRequest.password &&
    updateRequest.password !== ""
  ) {
    data.password =
      await bcrypt.hash(
        updateRequest.password,
        10,
      );
  }

  const result =
    await this.prismaService.user.update({
      where: {
        username,
      },
      data,
    });

  return {
    username: result.username,
    email: result.email,
    name: result.name,
    role: result.role,
  };
}

  async logout(
    user: User,
  ): Promise<boolean> {

    await this.prismaService.user.update({
      where: {
        username: user.username,
      },
      data: {
        token: null,
      },
    });

    return true;
  }

  async getAll(): Promise<UserResponse[]> {

    const users =
      await this.prismaService.user.findMany();

    return users.map((user) => ({
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
    }));
  }
}
