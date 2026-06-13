import type { Request, Response } from "express";
import { BaseController } from "../../../../abstract/BaseController.js";
import { UseCasesController } from "./useCaseController.js";
import { ClientSequelizeRepository } from "../../infrastructure/adapters/ClientSequelizeRepository.js";

export class ClientController extends BaseController {
  private static instance: ClientController;
  private useCases: UseCasesController;

  private constructor() {
    super();
    this.useCases = new UseCasesController(new ClientSequelizeRepository());
  }

  public static getInstance(): ClientController {
    if (!ClientController.instance) {
      ClientController.instance = new ClientController();
    }
    return ClientController.instance;
  }

  getById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Number(req.query.id);
      const result = await this.useCases.getById.execute(id);
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };

  getAll = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.useCases.getAll.execute();
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.useCases.create.execute(req.body);
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Number(req.query.id);
      const result = await this.useCases.update.execute(id, req.body);
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Number(req.query.id);
      const result = await this.useCases.delete.execute(id);
      this.ok(res, result);
    } catch (error) {
      this.fail(res, error);
    }
  };
}
