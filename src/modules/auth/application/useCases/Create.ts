import type { User } from "../../domain/model/User.js";
import type { IAuthRepository } from "../../domain/ports/IAuthRepository.js";
import type { TCreate } from "../../domain/types/TCreate.js";

export class Create {
  constructor(private repository: IAuthRepository) {}

  async execute(data: TCreate) {
    return this.repository.create(data);
  }
}
