import type { TRole } from "../../../../shared/types/TRole.js";
import type { TUserResponse } from "../../domain/types/TUserResponse.js";
import type UserSequelize from "../../infrastructure/models/UserSequelize.js";

export class UserOutMapper {
  static toResponse(model: UserSequelize): TUserResponse {
    return {
      email: model.email,
      role: model.role as TRole,
      active: model.active,
    };
  }
}
