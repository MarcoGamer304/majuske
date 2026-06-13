import UserSequelize from "../modules/auth/infrastructure/models/UserSequelize.js";
import ClientSequelize from "../modules/clients/infrastructure/models/ClientSequelize.js";

export const associations = () => {
  //clientes usuarios
  ClientSequelize.belongsTo(UserSequelize, {
    foreignKey: "usuario_id",
    as: "user",
  });

  UserSequelize.hasOne(ClientSequelize, {
    foreignKey: "usuario_id",
    as: "client",
  });
};
