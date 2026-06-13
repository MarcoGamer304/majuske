import type ClientSequelize from "../models/ClientSequelize.js";
import { Client } from "../../domain/models/Client.js";

export class ClientMapper {
  static toDomain(model: ClientSequelize): Client {
    const dto = model.toJSON();

    return new Client({
      id: dto.id,
      nombre: dto.nombre,
      primerApellido: dto.primerApellido,
      telefono: dto.telefono,
      direccionEntrega: dto.direccionEntrega,
      createdAt: dto.createdAt,
      usuarioId: dto.usuarioId,
    });
  }
}
