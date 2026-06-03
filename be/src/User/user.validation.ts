import { z, ZodType } from 'zod';

import {
  LoginUserRequest,
  RegisterUserRequest,
  UpdateUserRequest,
} from 'src/model/user.model';

export class UserValidation {
  static readonly REGISTER: ZodType<RegisterUserRequest> =
    z.object({
      username: z.string().min(1).max(255),

      email: z.email(),

      password: z.string().min(6).max(255),

      name: z.string().min(1).max(255),
    });

  static readonly LOGIN: ZodType<LoginUserRequest> =
    z.object({
      username: z.string().min(1).max(255),

      password: z.string().min(1).max(255),
    });

  static readonly UPDATE: ZodType<UpdateUserRequest> =
    z.object({
      username: z.string().min(1).max(255).optional(),
      name: z.string().min(1).max(255).optional(),
      email: z.email().optional(),
      role: z.string().min(1).max(255).optional(),
      password: z
        .string()
        .min(6)
        .max(255)
        .optional()
        .or(z.literal('')),
    });
}