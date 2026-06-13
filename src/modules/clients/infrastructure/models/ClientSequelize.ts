import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../../../../database/connection.js";

class ClientSequelize extends Model<
  InferAttributes<ClientSequelize>,
  InferCreationAttributes<ClientSequelize>
> {
  declare id: CreationOptional<number>;
  declare nombre: string;
  declare primerApellido: string;
  declare telefono: string;
  declare direccionEntrega: string;
  declare createdAt: CreationOptional<Date>;
  declare usuarioId: CreationOptional<number>;
}

ClientSequelize.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: false,
    },

    primerApellido: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: false,
      field: "primer_apellido",
    },

    telefono: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },

    direccionEntrega: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "direccion_entrega",
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "creado_en",
    },

    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "usuario_id",
      references: {
        model: "usuarios",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Cliente",
    tableName: "clientes",
    timestamps: false,
  },
);

export default ClientSequelize;
