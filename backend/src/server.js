import { env } from "./config/env.js";
import app from "./app.js";

const server = app.listen(env.PORT, "0.0.0.0", () => {
    console.log(
        `API executando na porta ${env.PORT}`
    );
});

function shutdown() {
    server.close(() => {
        process.exit(0);
    });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);