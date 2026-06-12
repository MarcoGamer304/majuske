import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../shared/utils/config.js";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const header = req.headers.authorization;

    if (!header)
      return res.status(401).json({ error: "Missing Authorization header" });

    const token = header.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Invalid token format" });

    const payload = jwt.verify(token, config.jwt.accessSecret);

    (req as any).user = payload;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid or expired token" });
  }
};
