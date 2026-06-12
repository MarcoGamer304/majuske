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
  declare primer_apellido: string;
  declare segundo_apellido: CreationOptional<string | null>;
  declare email: string;
  declare telefono: string;
  declare direccion_entrega: CreationOptional<string | null>;
  declare provincia: CreationOptional<string | null>;
  declare creado_en: CreationOptional<Date>;
  declare usuario_id: CreationOptional<number | null>;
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
    },
    primer_apellido: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    segundo_apellido: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    direccion_entrega: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    provincia: {
      type: DataTypes.STRING(30),
      allowNull: true,
    },
    creado_en: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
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