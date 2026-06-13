import type { IClientRepository } from "../../domain/ports/IClientRepository.js";
import { Client } from "../../domain/models/Client.js";
import ClientSequelize from "../models/ClientSequelize.js";
import type { TClient } from "../../domain/types/TClient.js";
import { ClientMapper } from "../mappers/ClientMapper.js";
import UserSequelize from "../../../auth/infrastructure/models/UserSequelize.js";

export class ClientSequelizeRepository implements IClientRepository {
  private static instance: ClientSequelizeRepository;

  public static getInstance(): ClientSequelizeRepository {
    if (!ClientSequelizeRepository.instance) {
      this.instance = new ClientSequelizeRepository();
    }
    return this.instance;
  }

  async getById(id: number): Promise<Client> {
    const client = await ClientSequelize.findByPk(id);
    if (!client) throw new Error("client not found");

    return ClientMapper.toDomain(client);
  }

  async getAll(): Promise<Client[]> {
    const clients = await ClientSequelize.findAll();

    return clients.map((u) => ClientMapper.toDomain(u));
  }

  async create(data: TClient): Promise<Client> {
    const user = await UserSequelize.findByPk(data.usuarioId);

    if (!user) {
      throw new Error("user not found");
    }

    const existingClient = await ClientSequelize.findOne({
      where: { usuarioId: data.usuarioId },
    });

    if (existingClient) {
      throw new Error("Client already exists for this user");
    }

    const client = await ClientSequelize.create(data);
    if (!client) throw new Error("client cannot be created");

    return ClientMapper.toDomain(client);
  }

  async update(id: number, data: Partial<Client>): Promise<Client> {
    const client = await ClientSequelize.findByPk(id);
    if (!client) throw new Error("client not found");

    await client.update(data);
    return ClientMapper.toDomain(client);
  }

  async delete(id: number): Promise<Client> {
    const client = await ClientSequelize.findByPk(id);
    if (!client) throw new Error("client not found");

    await client.destroy();
    return ClientMapper.toDomain(client);
  }

  async existsById(id: number): Promise<boolean> {
    const client = await ClientSequelize.findByPk(id);
    return !!client;
  }
}
