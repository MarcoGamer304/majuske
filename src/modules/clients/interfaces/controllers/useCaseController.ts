import { CreateClient } from "../../application/useCases/CreateClient.js";
import { DeleteClient } from "../../application/useCases/DeleteClient.js";
import { GetAllClients } from "../../application/useCases/GetAllClients.js";
import { GetClientById } from "../../application/useCases/GetClientById.js";
import { UpdateClient } from "../../application/useCases/UpdateClient.js";
import type { IClientRepository } from "../../domain/ports/IClientRepository.js";

export class UseCasesController {
  getAll: GetAllClients;
  getById: GetClientById;
  create: CreateClient;
  update: UpdateClient;
  delete: DeleteClient;

  constructor(private readonly repository: IClientRepository) {
    this.getAll = new GetAllClients(this.repository);
    this.getById = new GetClientById(this.repository);
    this.create = new CreateClient(this.repository);
    this.update = new UpdateClient(this.repository);
    this.delete = new DeleteClient(this.repository);
  }
}
