import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import type { IAuthTokenProvider } from "../../domain/ports/IAuthTokenProvider.js"; 
import { config } from "../../../../shared/utils/config.js"; 

export class JwtTokenProvider implements IAuthTokenProvider {
  sign(payload: any): string {
    return jwt.sign(
      payload,
      config.jwt.accessSecret as Secret,
      {
        expiresIn: config.jwt.expiresIn,
      } as SignOptions
    );
  }

  signRefresh(payload: any): string {
    return jwt.sign(payload, config.jwt.jwtRefreshSecret, {
      expiresIn: config.jwt.jwtRefreshExpiresIn,
    } as SignOptions);
  }

  verify(token: string): any {
    return jwt.verify(token, config.jwt.accessSecret);
  }

  verifyRefresh(token: string): any {
    return jwt.verify(token, config.jwt.jwtRefreshSecret);
  }
}
