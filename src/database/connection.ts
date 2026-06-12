import { Sequelize } from "sequelize";
import { config } from "../shared/utils/config.js";

export const sequelize = new Sequelize(
  config.db.name,
  config.db.user,
  config.db.password,
  {
    host: config.db.host,
    port: Number(config.db.port),
    dialect: "postgres",
    logging: false,
    /*dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },*/
    pool: {
      max: 5,
      min: 0,
      acquire: 60000,
      idle: 10000,
    },
  },
);
