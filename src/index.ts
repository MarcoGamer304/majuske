import app from "./app.js";
import { initDB } from "./database/init.js";
import { config } from "./shared/utils/config.js";

await initDB();

const PORT = config.server.port;

app.listen(PORT, () => {
  console.log("http://localhost:" + PORT);
});
