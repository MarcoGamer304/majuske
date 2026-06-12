import express, { type Request, type Response } from "express";
import cors from "cors";
import { limiter } from "./shared/utils/limiter.js";
import morgan from "morgan";
import bodyParser from "body-parser";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

import { config } from "./shared/utils/config.js";
import router from "./router/router.js";

const app = express();


app.use(helmet());
app.use(cors({ origin: config.server.corsOrigin, credentials: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(compression());
app.use(morgan("combined"));
app.use(cookieParser());
app.use(limiter);

app.use("/api",router);
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Default page" });
});

app.use("/api", router);

export default app; 