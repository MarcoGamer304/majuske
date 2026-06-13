import express from "express";
import authRouter from "../modules/auth/interfaces/routes/authRouter.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import clientRouter from "../modules/clients/interfaces/routes/clientRoutes.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/client", authMiddleware, clientRouter);
router.use("/test", authMiddleware, (req, res) => {
  res.json({ message: "test middlewares" });
});

export default router;
