import type { Client } from "../../domain/models/Client.js";
import type { IClientRepository } from "../../domain/ports/IClientRepository.js";

export class UpdateClient {
  constructor(private repository: IClientRepository) {}

  async execute(id: number, data: Client) {
    return this.repository.update(id, data);
  }
}
