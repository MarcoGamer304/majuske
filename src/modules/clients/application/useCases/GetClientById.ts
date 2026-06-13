import type { IClientRepository } from "../../domain/ports/IClientRepository.js";

export class GetClientById {
  constructor(private repository: IClientRepository) {}

  async execute(id: number) {
    return this.repository.getById(id);
  }
}
