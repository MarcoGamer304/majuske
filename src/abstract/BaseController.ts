import type { Response } from "express";

export abstract class BaseController {

  protected ok(res: Response, data: any): void {
    res.status(200).json(data);
  }

  protected created(res: Response, data: any): void {
    res.status(201).json(data);
  }

  protected fail(res: Response, error: unknown): void {
    const message = error instanceof Error ? error.message : error;
    res.status(500).json({ error: message });
  }
}
