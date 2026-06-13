export abstract class BaseConfig {
  public readonly db = {
    name: process.env.DATABASE || "",
    user: process.env.DB_USER || "",
    password: process.env.PASSWORD || "",
    host: process.env.HOST || "",
    port: Number(process.env.DB_PORT || "0"),
  };

  public readonly jwt = {
    accessSecret: process.env.JWT_ACCESS_SECRET || "",
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "",
    jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  };

  public readonly multer = {
    size: process.env.MULTER_SIZE || "5"
  }
  
  public readonly server = {
    env: process.env.NODE_ENV || "development",
    corsOrigin: process.env.CORS_ORIGIN || "*",
    port: Number(process.env.PORT || "3000"),
  };

  public required(name: string, value: string | number) {
    if (value === "" || value === undefined) {
      console.error(`Warning: Missing environment variable: ${name}`);
    }
  }
}
