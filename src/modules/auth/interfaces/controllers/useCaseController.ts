import { Login } from "../../application/useCases/Login.js";
import { Create } from "../../application/useCases/Create.js";
import type { IAuthRepository } from "../../domain/ports/IAuthRepository.js";
import type { IAuthTokenProvider } from "../../domain/ports/IAuthTokenProvider.js";
import { RefreshToken } from "../../application/useCases/RefreshToken.js";

export class UseCasesController {
  login: Login;
  create: Create;
  refresh: RefreshToken;

  constructor(
    private readonly repository: IAuthRepository,
    private readonly jwtProivder: IAuthTokenProvider
  ) {
    this.login = new Login(this.repository, this.jwtProivder);
    this.create = new Create(this.repository);
    this.refresh = new RefreshToken(this.jwtProivder);
  }
}
