import type { Client } from "../../domain/models/Client.js";
import type { IClientRepository } from "../../domain/ports/IClientRepository.js";

export class CreateClient {
  constructor(private repository: IClientRepository) {}

  async execute(data: Client) {
    return this.repository.create(data);
  }
}
