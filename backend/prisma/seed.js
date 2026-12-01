import { prisma } from "../src/database/prisma.js";
import { seedUsuarios } from "../src/modules/usuarios/seeds/usuarios.seed.js";

async function main() {
    console.log("Iniciando execução das seeds...");

    await seedUsuarios();

    console.log("Todas as seeds foram executadas com sucesso!");
}

main()
    .catch((error) => {
        console.error("Erro ao executar Seeds:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
