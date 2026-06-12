import app from "./app.js";
import { config } from "./shared/utils/config.js";

const PORT = config.server.port;

app.listen(PORT, () => {
  console.log("http://localhost:" + PORT);
});
