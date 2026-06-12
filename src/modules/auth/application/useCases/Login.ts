import type { User } from "../../domain/model/User.js";
import type { IAuthRepository } from "../../domain/ports/IAuthRepository.js";
import type { TLogin } from "../../domain/types/TLogin.js";
import type { JwtTokenProvider } from "../../infrastructure/adapters/JwtTokenProvider.js";

export class Login {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly tokenProvider: JwtTokenProvider
  ) {}

  async execute(data: TLogin) {
    const user = await this.authRepository.login(data);

    const payload = { id: user.id, email: user.email, rol: user.role };

    const accessToken = this.tokenProvider.sign(payload);
    const refreshToken = this.tokenProvider.signRefresh(payload);

    return {
      user,
      accessToken,
      refreshToken,
    };
  }
}
