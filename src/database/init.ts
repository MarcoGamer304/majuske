
import { associations } from "./associations.js";
import { sequelize } from "./connection.js";

export const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("successfully connected");
    associations();
    await sequelize.sync({ alter: false });
  } catch (err) {
    console.error("DB connection error:", err);
  }
};