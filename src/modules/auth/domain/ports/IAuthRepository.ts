import type { User } from "../model/User.js";
import type { TCreate } from "../types/TCreate.js";
import type { TLogin } from "../types/TLogin.js";
import type { TUserResponse } from "../types/TUserResponse.js";

export interface IAuthRepository {
  login(data: TLogin): Promise<User>;
  create(data: TCreate): Promise<TUserResponse>;
}
