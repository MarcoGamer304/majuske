import type { IClientRepository } from "../../domain/ports/IClientRepository.js";

export class GetAllClients {
  constructor(private repository: IClientRepository) {}

  async execute() {
    return this.repository.getAll();
  }
}
