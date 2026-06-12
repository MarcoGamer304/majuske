import type { Request, Response } from "express";
import { BaseController } from "../../domain/abstract/BaseController.js";
import { UseCasesController } from "./useCaseController.js";
import { AuthSequelizeRepository } from "../../infrastructure/adapters/AuthSequelizeRepository.js";
import { JwtTokenProvider } from "../../infrastructure/adapters/JwtTokenProvider.js";
import type { IAuthTokenProvider } from "../../domain/ports/IAuthTokenProvider.js";

export class AuthController extends BaseController {
  private static instance: AuthController;
  private useCases: UseCasesController;
  private jwtProvider: IAuthTokenProvider = new JwtTokenProvider();

  private constructor() {
    super();
    this.useCases = new UseCasesController(
      AuthSequelizeRepository.getInstance(),
      this.jwtProvider
    );
  }

  public static getInstance(): AuthController {
    if (!AuthController.instance) {
      AuthController.instance = new AuthController();
    }
    return AuthController.instance;
  }

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.useCases.login.execute(req.body);
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.useCases.create.execute(req.body);
      this.created(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };

  refresh = async (req: Request, res: Response): Promise<void> => {
    try {
      const { refreshToken } = req.body;
      const result = await this.useCases.refresh.execute(refreshToken);
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };
}
