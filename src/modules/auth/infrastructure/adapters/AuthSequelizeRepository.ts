import type { IAuthRepository } from "../../domain/ports/IAuthRepository.js";
import { User } from "../../domain/model/User.js";
import UserSequelize from "../models/UserSequelize.js";
import bcrypt from "bcrypt";
import { UserMapper } from "../mappers/UserMapper.js";
import type { TLogin } from "../../domain/types/TLogin.js";
import type { TCreate } from "../../domain/types/TCreate.js";
import { UserOutMapper } from "../../application/mapper/UserOutMapper.js";
import type { TUserResponse } from "../../domain/types/TUserResponse.js";

export class AuthSequelizeRepository implements IAuthRepository {
  private static instance: AuthSequelizeRepository;

  public static getInstance(): AuthSequelizeRepository {
    if (!AuthSequelizeRepository.instance) {
      this.instance = new AuthSequelizeRepository();
    }
    return this.instance;
  }

  async login(data: TLogin): Promise<User> {
    console.log(data);
    const user = await UserSequelize.findOne({
      where: {
        email: data.email,
      },
    });

    if (!user) {
      throw new Error("user not found");
    }

    const isValid = await bcrypt.compare(data.password, user.passwordHash!);

    if (!isValid) {
      throw new Error("invalid credentials");
    }

    return UserMapper.toDomain(user);
  }

  async create(data: TCreate): Promise<TUserResponse> {
    const exists = await UserSequelize.findOne({
      where: {
        email: data.email,
      },
    });

    if (exists) {
      throw new Error("email already exists");
    }

    const hashed = await bcrypt.hash(data.passwordHash, 10);
    console.log(data);
    const created = await UserSequelize.create({
      ...data,
      passwordHash: hashed,
    });

    return UserOutMapper.toResponse(created);
  }
}
