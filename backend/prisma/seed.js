import bcrypt from "bcrypt";
import { prisma } from "../src/database/prisma.js";

async function main() {
    const usuarios = [
        {
            nome: "Administrador de Teste",
            cpf: "997.082.480-53",
            matricula: "202600001",
            email: "admin@hospedamais.test",
            senha: "Admin@123456",
            perfil: "ADMINISTRADOR"
        },
        {
            nome: "Usuário de Teste",
            cpf: "737.800.930-06",
            matricula: "202600002",
            email: "usuario@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        }
    ];

    for (const usuario of usuarios) {
        const senhaHash = await bcrypt.hash(usuario.senha, 10);

        await prisma.usuario.upsert({
            where: {
                cpf: usuario.cpf
            },
            update: {
                nome: usuario.nome,
                matricula: usuario.matricula,
                email: usuario.email,
                perfil: usuario.perfil,
                ativo: true
            },
            create: {
                nome: usuario.nome,
                cpf: usuario.cpf,
                matricula: usuario.matricula,
                email: usuario.email,
                senhaHash,
                perfil: usuario.perfil
            }
        });
    }

    console.log("Usuários de teste criados com sucesso!");
}

main()
    .catch((error) => {
        console.error("Erro ao executar Seed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });