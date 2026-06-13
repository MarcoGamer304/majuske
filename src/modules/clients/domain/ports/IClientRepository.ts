import type { Client } from "../models/Client.js";
import type { TClient } from "../types/TClient.js";

export interface IClientRepository {
  getById(id: number): Promise<Client>;
  getAll(): Promise<Client[]>;
  create(data: TClient): Promise<Client>;
  update(id: number, data: Partial<Client>): Promise<Client>;
  delete(id: number): Promise<Client>;
  existsById(id: number): Promise<boolean>;
}
