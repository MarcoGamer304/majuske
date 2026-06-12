import type { TRole } from "../../../../shared/types/TRole.js";
import  { User } from "../../domain/model/User.js";
import  { EMAIL } from "../../domain/valueObjects/EMAIL.js";
import  { ID } from "../../domain/valueObjects/ID.js";
import type UserSequelize from "../../infrastructure/models/UserSequelize.js";

export class UserMapper {
  static toDomain(model: UserSequelize): User {
    const dto = model.toJSON();

    return new User({
      id: new ID(dto.id),
      email: new EMAIL(dto.email),
      passwordHash: dto.passwordHash ?? "",
      role: dto.role as TRole,
      active: dto.active,
      createdAt: dto.createdAt,
      updatedAt: dto.updatedAt,
    });
  }
}