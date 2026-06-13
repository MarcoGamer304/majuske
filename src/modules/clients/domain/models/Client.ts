import type { TClient } from "../types/TClient.js";

export class Client {
  public readonly id: number;
  public nombre: string;
  public primerApellido: string;
  public telefono: string;
  public direccionEntrega: string;
  public createdAt: Date;
  public usuarioId: number;

  constructor(props: TClient) {
    this.id = props.id;
    this.nombre = props.nombre;
    this.primerApellido = props.primerApellido;
    this.telefono = props.telefono;
    this.direccionEntrega = props.direccionEntrega;
    this.createdAt = props.createdAt;
    this.usuarioId = props.usuarioId;
  }

  equals(object: Client) {
    return this === object;
  }
}
