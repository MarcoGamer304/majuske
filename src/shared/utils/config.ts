import { BaseConfig } from "../../modules/auth/domain/abstract/BaseConfig.js";
import dotenv from "dotenv";

dotenv.config();

class Config extends BaseConfig {
  private static instance: Config;

  private constructor() {
    super();
    this.required("JWT_ACCESS_SECRET", this.jwt.accessSecret);
    this.required("DATABASE", this.db.name);
    this.required("FILE_SIZE", this.multer.size);
  }

  public static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

export const config = Config.getInstance();
