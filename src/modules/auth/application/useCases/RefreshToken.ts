import type { JwtTokenProvider } from "../../infrastructure/adapters/JwtTokenProvider.js";

export class RefreshToken {
  constructor(private readonly tokenProvider: JwtTokenProvider) {}

  async execute(refreshToken: string) {
    try {
      const payload = this.tokenProvider.verifyRefresh(refreshToken);

      const newAccess = this.tokenProvider.sign({
        id: payload.id,
        email: payload.email,
      });

      return { accessToken: newAccess };
    } catch (err) {
      throw new Error("invalid refresh token");
    }
  }
}
