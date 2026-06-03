export class RegisterUserRequest {
  username!: string;
  email!: string;
  password!: string;
  name!: string;
}

export class LoginUserRequest {
  username!: string;
  password!: string;
}

export class UpdateUserRequest {
  username?: string;
  name?: string;
  password?: string;
  email?: string;
  role?: string;
}

export class UserResponse {
  username!: string;
  email!: string;
  name!: string;
  role!: string;
  token?: string| null;
}