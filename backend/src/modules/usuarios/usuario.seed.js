import bcrypt from "bcrypt";
import { prisma } from "../../src/database/prisma.js";

export async function seedUsuarios() {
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
            nome: "Usuário 01",
            cpf: "111.111.111-11",
            matricula: "202600002",
            email: "usuario01@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 02",
            cpf: "222.222.222-22",
            matricula: "202600003",
            email: "usuario02@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 03",
            cpf: "333.333.333-33",
            matricula: "202600004",
            email: "usuario03@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 04",
            cpf: "444.444.444-44",
            matricula: "202600005",
            email: "usuario04@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 05",
            cpf: "555.555.555-55",
            matricula: "202600006",
            email: "usuario05@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 06",
            cpf: "666.666.666-66",
            matricula: "202600007",
            email: "usuario06@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 07",
            cpf: "777.777.777-77",
            matricula: "202600008",
            email: "usuario07@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 08",
            cpf: "888.888.888-88",
            matricula: "202600009",
            email: "usuario08@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 09",
            cpf: "999.999.999-99",
            matricula: "202600010",
            email: "usuario09@hospedamais.test",
            senha: "Usuario@123456",
            perfil: "USUARIO"
        },
        {
            nome: "Usuário 10",
            cpf: "123.456.789-09",
            matricula: "202600011",
            email: "usuario10@hospedamais.test",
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

    console.log(`Total de usuários cadastrados: ${usuarios.length}`);
}
