import type { IClientRepository } from "../../domain/ports/IClientRepository.js";

export class DeleteClient {
  constructor(private repository: IClientRepository) {}

  async execute(id: number) {
    return this.repository.delete(id);
  }
}
