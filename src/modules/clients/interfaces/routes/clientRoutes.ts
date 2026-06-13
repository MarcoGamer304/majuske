import express from "express";
import { ClientController } from "../controllers/clientController.js";

const controller = ClientController.getInstance();
const clientRouter = express.Router();

clientRouter.get("/all", controller.getAll);
clientRouter.get("/", controller.getById);
clientRouter.post("/", controller.create);
clientRouter.patch("/", controller.update);
clientRouter.delete("/", controller.delete);

export default clientRouter;
